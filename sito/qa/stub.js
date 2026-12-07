(function(){
  const EDITOR = window.__EDITOR__;
  const store = window.__FIX__||{};
  const snap = (path)=>({exists: path in store, id: path.split('/').pop(), data: ()=>JSON.parse(JSON.stringify(store[path]||{}))});
  const coll = (c)=>({docs: Object.keys(store).filter(k=>k.startsWith(c+'/')&&k.split('/').length===c.split('/').length+1).map(snap), metadata:{fromCache:false}, empty:false, size:0});
  const docRef = (p)=>({id:p.split('/').pop(), get:async()=>snap(p), set:async(d)=>{store[p]=d; window.__writes.push(['set',p]);}, update:async(d)=>{store[p]={...(store[p]||{}),...d}; window.__writes.push(['update',p]);}, delete:async()=>{delete store[p]; window.__writes.push(['delete',p]);}, onSnapshot:(cb,err)=>{setTimeout(()=>cb(snap(p)),5); return ()=>{};}, collection:(c)=>collRef(p+'/'+c)});
  const collRef = (c)=>({get:async()=>coll(c), onSnapshot:(cb,err)=>{setTimeout(()=>cb(coll(c)),5); return ()=>{};}, doc:(id)=>docRef(c+'/'+id), add:async(d)=>{const id='x'+Math.random().toString(36).slice(2);store[c+'/'+id]=d;return docRef(c+'/'+id);}, where:()=>collRef(c), orderBy:()=>collRef(c), limit:()=>collRef(c)});
  window.__writes=[];
  const db={collection:collRef, doc:docRef};
  const user={canEdit:async()=>EDITOR, id:async()=>'u_test', name:async()=>'Tester'};
  window.claude={use:async(n)=>n==='db'?db:n==='user'?user:null};
})();
