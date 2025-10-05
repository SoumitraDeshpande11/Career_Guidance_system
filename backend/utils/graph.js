// Graph utilities: build mapping from skills -> careers and BFS/DFS traversal
// Also exposes normalizeTokens to standardize strings
function normalizeToken(t){
  return (t||'').toString().toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim();
}
function normalizeTokens(arr){
  const out=[]; (arr||[]).forEach(s=>{
    const tok = normalizeToken(s);
    if(!tok) return;
    // split multi-word tokens into atomic tokens too
    tok.split(/\s+/).forEach(t=>{ if(t && !out.includes(t)) out.push(t); });
  });
  return out;
}

function buildSkillGraph(careers){
  // skill -> Set(careerId)
  const skillToCareers = new Map();
  const careerToSkills = new Map();
  careers.forEach(c => {
    const skills = normalizeTokens(c.skillsRequired || []);
    careerToSkills.set(c.id, new Set(skills));
    skills.forEach(s => {
      if(!skillToCareers.has(s)) skillToCareers.set(s, new Set());
      skillToCareers.get(s).add(c.id);
    });
  });
  return { skillToCareers, careerToSkills };
}

function bfsCandidates(userSkills, graph){
  const queue = [...new Set(userSkills)];
  const visitedSkills = new Set();
  const candidateCareers = new Set();
  while(queue.length){
    const s = queue.shift();
    if(visitedSkills.has(s)) continue;
    visitedSkills.add(s);
    const careers = graph.skillToCareers.get(s);
    if(careers){ careers.forEach(id => candidateCareers.add(id)); }
  }
  return candidateCareers;
}

module.exports = { buildSkillGraph, bfsCandidates, normalizeTokens };
