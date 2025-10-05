const functions = require('firebase-functions');
const admin = require('firebase-admin');

// Initialize Admin SDK for Firestore and optional Realtime Database
try { admin.app(); } catch (e) { admin.initializeApp(); }
const db = admin.firestore();

// Utils
const { buildSkillGraph, bfsCandidates, normalizeTokens } = require('../utils/graph');
const { topK } = require('../utils/heap');
const { buildTrie, trieSearch } = require('../utils/trie');
const { computeFitDP } = require('../utils/dp');
const { jaccardSim, containsAnyRK } = require('../utils/hashing');

// Simple random ID for results docs
function makeId() {
  return Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
}

// Scoring weights - adjust as needed
const WEIGHTS = { skills: 0.45, interests: 0.2, aptitudes: 0.3, description: 0.05 };

async function loadCareers() {
  const snap = await db.collection('careers').get();
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

function scoreCareer(user, career) {
  const userSkills = normalizeTokens(user.skills || []);
  const userInterests = normalizeTokens(user.interests || []);
  const userAptitudes = normalizeTokens(user.aptitudes || []);

  const careerSkills = normalizeTokens(career.skillsRequired || []);
  const text = (career.description || '') + ' ' + (career.careerName || '');

  // Hashing-based overlap
  const skillScore = jaccardSim(new Set(userSkills), new Set(careerSkills)) * 100;
  const interestScore = containsAnyRK(userInterests, text) ? 100 : (jaccardSim(new Set(userInterests), new Set(careerSkills)) * 100 * 0.6);

  // DP-based aptitude fit
  const aptitudeScore = computeFitDP(userAptitudes, careerSkills) * 100; // returns 0..1

  // Description relevance via substring match
  const descScore = containsAnyRK(userSkills, text) ? 100 : 0;

  const total = WEIGHTS.skills * skillScore + WEIGHTS.interests * interestScore + WEIGHTS.aptitudes * aptitudeScore + WEIGHTS.description * descScore;
  return total;
}

exports.recommendCareers = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { aptitudes = [], interests = [], skills = [], limit = 5 } = req.body || {};
    if (!Array.isArray(aptitudes) || !Array.isArray(interests) || !Array.isArray(skills)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }

    const careers = await loadCareers();
    if (!careers.length) return res.status(200).json({ resultId: null, top: [] });

    // Build graph Skill <-> Careers and traverse from user's skills
    const graph = buildSkillGraph(careers);
    const candidates = bfsCandidates(normalizeTokens(skills), graph);
    const pool = candidates.size ? careers.filter(c => candidates.has(c.id)) : careers;

    // Rank with a heap
    const scored = pool.map(c => ({ career: c, score: scoreCareer({ aptitudes, interests, skills }, c) }));
    const top = topK(scored, Math.min(limit, 5), (a, b) => a.score - b.score)
      .sort((a, b) => b.score - a.score)
      .map(x => ({
        id: x.career.id,
        careerName: x.career.careerName,
        description: x.career.description,
        skillsRequired: x.career.skillsRequired,
        educationPath: x.career.educationPath,
        futureDemand: x.career.futureDemand,
        score: x.score
      }));

    const resultId = makeId();
    await db.collection('results').doc(resultId).set({
      recommendations: top,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      meta: { count: top.length }
    });

    // Optional: bump trending counts (if RTDB configured)
    try {
      if (admin.database) {
        top.forEach(t => {
          admin.database().ref('trending/' + t.id).transaction(cur => (cur || 0) + 1);
        });
      }
    } catch (e) { /* ignore */ }

    return res.json({ resultId, top });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal error' });
  }
});

exports.searchCareers = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.set('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const q = (req.query.q || '').toString().trim().toLowerCase();
    if (!q) return res.json({ suggestions: [] });
    const careers = await loadCareers();
    const trie = buildTrie(careers.map(c => c.careerName));
    const suggestions = trieSearch(trie, q).slice(0, 10);
    return res.json({ suggestions });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: 'Internal error' });
  }
});
