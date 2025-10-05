// Dynamic Programming for aptitude fit: match user aptitudes to career skills with mapping weights
// Returns a normalized score 0..1
const MAP={
  analytical:['analysis','math','statistics','data','research','problem','logic','quant'],
  creative:['design','ux','ui','writing','content','art','creative','visual'],
  technical:['programming','coding','software','engineering','cloud','systems','network','security'],
  people:['communication','teaching','presentation','sales','team','customer','support','leadership'],
  leadership:['leadership','management','strategy','planning','product','project'],
  detail:['testing','qa','documentation','compliance','accounting','audit','attention']
};

function affinity(apt, skill){
  const keywords=(MAP[apt]||[]);
  return keywords.some(k=>skill.includes(k)) ? 1 : 0;
}

function computeFitDP(userAptitudes, careerSkills){
  const A = Array.from(new Set(userAptitudes||[]));
  const S = Array.from(new Set((careerSkills||[]).map(s=>s.toLowerCase())));
  if(!A.length || !S.length) return 0;
  // DP over subsets of skills to pick best matches for aptitudes
  const m=A.length, n=S.length;
  const memo=new Map();
  function dp(i, usedMask){
    const key=i+'|'+usedMask;
    if(i===m) return 0;
    if(memo.has(key)) return memo.get(key);
    let best=0;
    // option to skip aptitude i
    best=Math.max(best, dp(i+1, usedMask));
    for(let j=0;j<n;j++){
      if(!(usedMask & (1<<j))){
        const gain=affinity(A[i], S[j]);
        best=Math.max(best, gain + dp(i+1, usedMask | (1<<j)));
      }
    }
    memo.set(key,best); return best;
  }
  const matches=dp(0,0);
  const maxPossible=Math.min(m,n);
  return maxPossible? (matches/maxPossible) : 0;
}

module.exports={ computeFitDP };
