const sb=supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_KEY);
async function api(m,u,b){
 const [,,col,id]=u.split("/");let r;
 if(u==="/api/login"){r=await sb.auth.signInWithPassword({email:CFG.ADMIN_EMAIL,password:b.password});if(r.error)throw new Error("Wrong password");return{token:r.data.session.access_token}}
 if(u==="/api/password")r=await sb.auth.updateUser({password:b.password});
 else if(m==="GET")r=await sb.from(col).select("*");
 else if(m==="PUT")r=await sb.from(col).upsert({id:decodeURIComponent(id),country:"India",state:b.state,price:b.price,unit:b.unit||"",note:b.note||"",ts:Date.now()});
 else if(m==="DELETE")r=await sb.from(col).delete().eq("id",decodeURIComponent(id));
 else if(u==="/api/queries"&&m==="POST")r=await sb.from("queries").insert({id:"q"+Date.now()+Math.random().toString(36).slice(2,5),name:String(b.name||"").slice(0,80),phone:String(b.phone||"").slice(0,20),text:String(b.text||"").slice(0,1000),ts:Date.now()});
 if(!r||r.error)throw new Error(r?r.error.message:"Error");
 return m==="GET"?r.data:null;
}
