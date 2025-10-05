// Binary heap with custom comparator; topK helper
class Heap{
  constructor(compare){ this.data=[]; this.compare=compare||((a,b)=>a-b); }
  size(){ return this.data.length; }
  peek(){ return this.data[0]; }
  push(x){ this.data.push(x); this._up(this.size()-1); }
  pop(){ if(this.size()===0) return undefined; const top=this.data[0]; const last=this.data.pop(); if(this.size()>0){ this.data[0]=last; this._down(0); } return top; }
  _up(i){
    while(i>0){
      const p=((i-1)>>1); if(this.compare(this.data[i],this.data[p])>=0) break;
      [this.data[i],this.data[p]]=[this.data[p],this.data[i]]; i=p;
    }
  }
  _down(i){
    const n=this.size();
    while(true){
      let l=i*2+1,r=i*2+2,m=i;
      if(l<n && this.compare(this.data[l],this.data[m])<0) m=l;
      if(r<n && this.compare(this.data[r],this.data[m])<0) m=r;
      if(m===i) break;
      [this.data[i],this.data[m]]=[this.data[m],this.data[i]]; i=m;
    }
  }
}

function topK(arr, k, compare){
  if(k<=0) return [];
  const heap=new Heap((a,b)=>compare ? compare(a,b) : a-b);
  arr.forEach(x=>{
    if(heap.size()<k){ heap.push(x); }
    else if(compare ? compare(x, heap.peek())>0 : x>heap.peek()){
      heap.pop(); heap.push(x);
    }
  });
  const res=[]; while(heap.size()) res.push(heap.pop());
  return res; // ascending order
}

module.exports={ Heap, topK };
