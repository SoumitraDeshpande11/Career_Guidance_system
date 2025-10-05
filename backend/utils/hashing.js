// Hashing & string matching utilities: Jaccard similarity and Rabin-Karp containsAny
function hashString(s){
  let h=0; for(let i=0;i<s.length;i++){ h=(h*131 + s.charCodeAt(i))>>>0; } return h;
}
function jaccardSim(A, B){
  const a=new Set(A), b=new Set(B); let inter=0; a.forEach(x=>{ if(b.has(x)) inter++; });
  const uni=a.size + b.size - inter; return uni? inter/uni : 0;
}

function containsAnyRK(needles, haystack){
  const text=(haystack||'').toString().toLowerCase();
  for(const n of (needles||[])){
    const pat=(n||'').toString().toLowerCase();
    if(!pat) continue;
    const m=pat.length, t=text.length; if(m===0||m>t) continue;
    const base=256, mod=1000000007;
    let ph=0, th=0, h=1;
    for(let i=0;i<m-1;i++) h=(h*base)%mod;
    for(let i=0;i<m;i++){ ph=(base*ph + pat.charCodeAt(i))%mod; th=(base*th + text.charCodeAt(i))%mod; }
    for(let i=0;i<=t-m;i++){
      if(ph===th){ if(text.slice(i,i+m)===pat) return true; }
      if(i<t-m){ th=(base*(th - text.charCodeAt(i)*h % mod + mod)%mod + text.charCodeAt(i+m))%mod; }
    }
  }
  return false;
}

module.exports={ jaccardSim, containsAnyRK, hashString };
