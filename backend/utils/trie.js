// Trie for prefix search over career names
function Node(){ this.children={}; this.end=false; this.values=[]; }
function buildTrie(words){
  const root=new Node();
  words.forEach(w=>{
    const word=(w||'').toString().toLowerCase();
    let cur=root;
    for(const ch of word){
      if(!cur.children[ch]) cur.children[ch]=new Node();
      cur=cur.children[ch];
    }
    cur.end=true; cur.values.push(w);
  });
  return root;
}
function trieSearch(root, prefix){
  const p=(prefix||'').toLowerCase();
  let cur=root;
  for(const ch of p){ if(!cur.children[ch]) return []; cur=cur.children[ch]; }
  const out=[];
  (function dfs(node){ if(node.end) out.push(...node.values); for(const k in node.children) dfs(node.children[k]); })(cur);
  return Array.from(new Set(out));
}
module.exports={ buildTrie, trieSearch };