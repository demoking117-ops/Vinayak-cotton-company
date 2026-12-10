(function(){
const tk=()=>{try{return sessionStorage.getItem("tk")||""}catch(e){return ""}};
async function api(m,u,b){const r=await fetch(u,{method:m,headers:{"Content-Type":"application/json",Authorization:"Bearer "+tk()},body:b?JSON.stringify(b):undefined});if(!r.ok)throw new Error((await r.text())||r.status);return r.status===204?null:r.json()}
const db={collection(name){return{
 doc(id){return{
  set:d=>name==="queries"?api("POST","/api/queries",d):api("PUT","/api/"+name+"/"+encodeURIComponent(id),d),
  delete:()=>api("DELETE","/api/"+name+"/"+encodeURIComponent(id)),
  onSnapshot(cb){cb({exists:false,data:()=>({})})}}},
 onSnapshot(cb,eb){let last="";const run=async()=>{try{const l=await api("GET","/api/"+name);const s=JSON.stringify(l);if(s!==last){last=s;cb({docs:l.map(x=>({id:x.id,data:()=>{const{id,...r}=x;return r}}))})}}catch(e){if(eb&&!last)eb(e)}};run();setInterval(run,4000)}}}};
window.claude={use:async n=>n==="db"?db:n==="user"?{id:async()=>{let v=localStorage.getItem("vid");if(!v){v="v"+Math.random().toString(36).slice(2);localStorage.setItem("vid",v)}return v}}:null};
})();
