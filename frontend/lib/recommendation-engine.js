// Client-side recommendation engine using DSA algorithms
// This runs in the browser without needing Cloud Functions

// ============================================
// 1. GRAPH UTILITIES (BFS)
// ============================================

function normalizeToken(t) {
  return (t || '').toString().toLowerCase().replace(/[^a-z0-9+#]+/g, ' ').trim();
}

function normalizeTokens(arr) {
  const out = [];
  (arr || []).forEach(s => {
    const tok = normalizeToken(s);
    if (!tok) return;
    tok.split(/\s+/).forEach(t => {
      if (t && !out.includes(t)) out.push(t);
    });
  });
  return out;
}

function buildSkillGraph(careers) {
  const skillToCareers = new Map();
  careers.forEach(c => {
    const skills = normalizeTokens(c.skillsRequired || []);
    skills.forEach(s => {
      if (!skillToCareers.has(s)) skillToCareers.set(s, new Set());
      skillToCareers.get(s).add(c.id);
    });
  });
  return { skillToCareers };
}

function bfsCandidates(userSkills, graph) {
  const queue = [...new Set(userSkills)];
  const visitedSkills = new Set();
  const candidateCareers = new Set();
  
  while (queue.length) {
    const s = queue.shift();
    if (visitedSkills.has(s)) continue;
    visitedSkills.add(s);
    const careers = graph.skillToCareers.get(s);
    if (careers) {
      careers.forEach(id => candidateCareers.add(id));
    }
  }
  return candidateCareers;
}

// ============================================
// 2. HEAP (Priority Queue for Top-K)
// ============================================

class Heap {
  constructor(compare) {
    this.data = [];
    this.compare = compare || ((a, b) => a - b);
  }
  
  size() {
    return this.data.length;
  }
  
  peek() {
    return this.data[0];
  }
  
  push(x) {
    this.data.push(x);
    this._up(this.size() - 1);
  }
  
  pop() {
    if (this.size() === 0) return undefined;
    const top = this.data[0];
    const last = this.data.pop();
    if (this.size() > 0) {
      this.data[0] = last;
      this._down(0);
    }
    return top;
  }
  
  _up(i) {
    while (i > 0) {
      const p = ((i - 1) >> 1);
      if (this.compare(this.data[i], this.data[p]) >= 0) break;
      [this.data[i], this.data[p]] = [this.data[p], this.data[i]];
      i = p;
    }
  }
  
  _down(i) {
    const n = this.size();
    while (true) {
      let l = i * 2 + 1, r = i * 2 + 2, m = i;
      if (l < n && this.compare(this.data[l], this.data[m]) < 0) m = l;
      if (r < n && this.compare(this.data[r], this.data[m]) < 0) m = r;
      if (m === i) break;
      [this.data[i], this.data[m]] = [this.data[m], this.data[i]];
      i = m;
    }
  }
}

function topK(arr, k, compare) {
  if (k <= 0) return [];
  const heap = new Heap((a, b) => compare ? compare(a, b) : a - b);
  arr.forEach(x => {
    if (heap.size() < k) {
      heap.push(x);
    } else if (compare ? compare(x, heap.peek()) > 0 : x > heap.peek()) {
      heap.pop();
      heap.push(x);
    }
  });
  const res = [];
  while (heap.size()) res.push(heap.pop());
  return res;
}

// ============================================
// 3. HASHING (Jaccard Similarity + Rabin-Karp)
// ============================================

function jaccardSim(A, B) {
  const a = new Set(A), b = new Set(B);
  let inter = 0;
  a.forEach(x => {
    if (b.has(x)) inter++;
  });
  const uni = a.size + b.size - inter;
  return uni ? inter / uni : 0;
}

function containsAnyRK(needles, haystack) {
  const text = (haystack || '').toString().toLowerCase();
  for (const n of (needles || [])) {
    const pat = (n || '').toString().toLowerCase();
    if (!pat) continue;
    if (text.includes(pat)) return true;
  }
  return false;
}

// ============================================
// 4. DYNAMIC PROGRAMMING (Aptitude Matching)
// ============================================

const APTITUDE_MAP = {
  // Work style aptitudes
  independent: ['autonomous', 'self', 'individual', 'solo', 'independent'],
  team: ['team', 'collaborative', 'group', 'cooperation', 'teamwork'],
  leadership: ['leadership', 'management', 'strategy', 'planning', 'product', 'project', 'lead', 'manager'],
  'client-facing': ['client', 'customer', 'sales', 'account', 'relationship', 'stakeholder'],
  mentoring: ['teaching', 'training', 'mentoring', 'coaching', 'education', 'instructor'],
  'cross-functional': ['cross', 'interdisciplinary', 'collaboration', 'integration'],
  
  // Problem-solving aptitudes
  analytical: ['analysis', 'math', 'statistics', 'data', 'research', 'problem', 'logic', 'quant', 'analytical', 'metrics'],
  creative: ['design', 'ux', 'ui', 'writing', 'content', 'art', 'creative', 'visual', 'innovation', 'brainstorm'],
  systematic: ['process', 'methodology', 'framework', 'systematic', 'structured', 'agile', 'scrum'],
  'hands-on': ['hands', 'practical', 'prototype', 'experiment', 'build', 'maker'],
  research: ['research', 'study', 'investigation', 'academic', 'literature', 'scientific'],
  collaborative: ['collaborative', 'team', 'group', 'workshop', 'session'],
  
  // Soft skills aptitudes
  communication: ['communication', 'presentation', 'writing', 'speaking', 'verbal', 'written'],
  creativity: ['creative', 'innovation', 'ideation', 'design', 'artistic'],
  'problem-solving': ['problem', 'solving', 'troubleshoot', 'debug', 'solution'],
  'attention-to-detail': ['detail', 'precision', 'accuracy', 'quality', 'meticulous', 'qa', 'testing'],
  empathy: ['empathy', 'emotional', 'compassion', 'understanding', 'patient', 'care'],
  organization: ['organization', 'planning', 'time', 'management', 'scheduling', 'coordination'],
  adaptability: ['adaptability', 'flexible', 'agile', 'learning', 'change'],
  negotiation: ['negotiation', 'persuasion', 'influence', 'sales', 'deal'],
  presentation: ['presentation', 'public', 'speaking', 'demo', 'pitch'],
  
  // Technical skills
  programming: ['programming', 'coding', 'software', 'development', 'engineer'],
  'web-dev': ['web', 'frontend', 'backend', 'fullstack', 'html', 'css', 'javascript'],
  'data-analysis': ['data', 'analytics', 'visualization', 'tableau', 'powerbi', 'excel'],
  'machine-learning': ['machine', 'learning', 'ai', 'artificial', 'intelligence', 'ml', 'deep'],
  'design-tools': ['design', 'figma', 'adobe', 'sketch', 'photoshop', 'illustrator', 'ux', 'ui'],
  databases: ['database', 'sql', 'nosql', 'mongodb', 'postgresql', 'mysql'],
  cloud: ['cloud', 'aws', 'azure', 'gcp', 'devops', 'infrastructure'],
  devops: ['devops', 'ci', 'cd', 'jenkins', 'docker', 'kubernetes', 'deployment'],
  mobile: ['mobile', 'ios', 'android', 'react', 'native', 'flutter', 'swift'],
  cad: ['cad', '3d', 'modeling', 'autocad', 'solidworks', 'blender'],
  testing: ['testing', 'qa', 'quality', 'assurance', 'automation', 'selenium']
};

function affinity(apt, skill) {
  const keywords = (APTITUDE_MAP[apt] || []);
  return keywords.some(k => skill.includes(k)) ? 1 : 0;
}

function computeFitDP(userAptitudes, careerSkills) {
  const A = Array.from(new Set(userAptitudes || []));
  const S = Array.from(new Set((careerSkills || []).map(s => s.toLowerCase())));
  if (!A.length || !S.length) return 0;
  
  const m = A.length, n = S.length;
  const memo = new Map();
  
  function dp(i, usedMask) {
    const key = i + '|' + usedMask;
    if (i === m) return 0;
    if (memo.has(key)) return memo.get(key);
    
    let best = 0;
    best = Math.max(best, dp(i + 1, usedMask));
    
    for (let j = 0; j < n; j++) {
      if (!(usedMask & (1 << j))) {
        const gain = affinity(A[i], S[j]);
        best = Math.max(best, gain + dp(i + 1, usedMask | (1 << j)));
      }
    }
    memo.set(key, best);
    return best;
  }
  
  const matches = dp(0, 0);
  const maxPossible = Math.min(m, n);
  return maxPossible ? (matches / maxPossible) : 0;
}

// ============================================
// 5. SCORING & RECOMMENDATION ENGINE
// ============================================

const WEIGHTS = { skills: 0.45, interests: 0.2, aptitudes: 0.3, description: 0.05 };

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
  const aptitudeScore = computeFitDP(userAptitudes, careerSkills) * 100;
  
  // Description relevance
  const descScore = containsAnyRK(userSkills, text) ? 100 : 0;
  
  const total = WEIGHTS.skills * skillScore + WEIGHTS.interests * interestScore + WEIGHTS.aptitudes * aptitudeScore + WEIGHTS.description * descScore;
  return total;
}

export function getRecommendations(userInput, careersData, limit = 5) {
  const { aptitudes = [], interests = [], skills = [] } = userInput;
  
  if (!careersData || !careersData.length) {
    return [];
  }
  
  // Build graph and filter candidates using BFS
  const graph = buildSkillGraph(careersData);
  const candidates = bfsCandidates(normalizeTokens(skills), graph);
  const pool = candidates.size ? careersData.filter(c => candidates.has(c.id)) : careersData;
  
  // Score all candidates
  const scored = pool.map(c => ({
    career: c,
    score: scoreCareer({ aptitudes, interests, skills }, c)
  }));
  
  // Use heap to get top K
  const top = topK(scored, Math.min(limit, 5), (a, b) => a.score - b.score)
    .sort((a, b) => b.score - a.score)
    .map(x => ({
      id: x.career.id,
      careerName: x.career.careerName,
      description: x.career.description,
      skillsRequired: x.career.skillsRequired,
      educationPath: x.career.educationPath,
      futureDemand: x.career.futureDemand,
      averageSalary: x.career.averageSalary,
      workEnvironment: x.career.workEnvironment,
      score: Math.round(x.score * 100) / 100
    }));
  
  return top;
}

// ============================================
// 6. TRIE (For Search Autocomplete)
// ============================================

class TrieNode {
  constructor() {
    this.children = {};
    this.end = false;
    this.values = [];
  }
}

export function buildTrie(words) {
  const root = new TrieNode();
  words.forEach(w => {
    const word = (w || '').toString().toLowerCase();
    let cur = root;
    for (const ch of word) {
      if (!cur.children[ch]) cur.children[ch] = new TrieNode();
      cur = cur.children[ch];
    }
    cur.end = true;
    cur.values.push(w);
  });
  return root;
}

export function trieSearch(root, prefix) {
  const p = (prefix || '').toLowerCase();
  let cur = root;
  for (const ch of p) {
    if (!cur.children[ch]) return [];
    cur = cur.children[ch];
  }
  const out = [];
  function dfs(node) {
    if (node.end) out.push(...node.values);
    for (const k in node.children) dfs(node.children[k]);
  }
  dfs(cur);
  return Array.from(new Set(out));
}
