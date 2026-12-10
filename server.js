// Vinayak Cotton Company - zero-dependency Node server (Node 16+)
const http=require("http"),fs=require("fs"),path=require("path"),crypto=require("crypto");
const PORT=process.env.PORT||3000,DATA=path.join(__dirname,"data.json"),PUB=__dirname;
const hash=(p,s)=>crypto.scryptSync(p,s,32).toString("hex");
let db={prices:{},queries:{}};
try{db=JSON.parse(fs.readFileSync(DATA))}catch(e){}
if(!db.salt){db.salt=crypto.randomBytes(16).toString("hex");db.pass=hash(process.env.ADMIN_PASSWORD||"cotton@123",db.salt)}
const save=()=>fs.writeFileSync(DATA,JSON.stringify(db));save();
const tokens=new Map();
const send=(res,c,b,t="application/json")=>{res.writeHead(c,{"Content-Type":t});res.end(typeof b==="string"||Buffer.isBuffer(b)?b:JSON.stringify(b))};
const body=req=>new Promise(r=>{let s="";req.on("data",c=>{s+=c;if(s.length>1e5)req.destroy()});req.on("end",()=>{try{r(JSON.parse(s||"{}"))}catch(e){r({})}})});
const authed=req=>{const e=tokens.get((req.headers.authorization||"").slice(7));return !!e&&e>Date.now()};
const list=o=>Object.entries(o).map(([id,v])=>({id,...v}));
const MIME={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".png":"image/png",".jpg":"image/jpeg"};
http.createServer(async(req,res)=>{
 const p=new URL(req.url,"http://x").pathname;
 try{
  if(p.startsWith("/api/")){
   const [,,col,id]=p.split("/"),m=req.method;
   if(p==="/api/login"&&m==="POST"){const b=await body(req);
    const ok=typeof b.password==="string"&&crypto.timingSafeEqual(Buffer.from(hash(b.password,db.salt)),Buffer.from(db.pass));
    if(!ok)return send(res,401,{error:"bad password"});
    const t=crypto.randomBytes(24).toString("hex");tokens.set(t,Date.now()+12*36e5);return send(res,200,{token:t})}
   if(col==="prices"&&m==="GET"&&!id)return send(res,200,list(db.prices));
   if(col==="queries"&&m==="POST"){const b=await body(req),text=String(b.text||"").slice(0,1000);
    if(!text)return send(res,400,{});if(Object.keys(db.queries).length>=500)return send(res,429,{});
    db.queries["q"+Date.now()+Math.random().toString(36).slice(2,5)]={name:String(b.name||"").slice(0,80),phone:String(b.phone||"").slice(0,20),text,ts:Date.now()};save();return send(res,204,"")}
   if(!authed(req))return send(res,401,{error:"login required"});
   if(p==="/api/password"&&m==="POST"){const b=await body(req);if(typeof b.password!=="string"||b.password.length<8)return send(res,400,{});
    db.salt=crypto.randomBytes(16).toString("hex");db.pass=hash(b.password,db.salt);save();return send(res,204,"")}
   if(col==="queries"&&m==="GET")return send(res,200,list(db.queries));
   if(col==="prices"&&id&&m==="PUT"){const b=await body(req),price=Number(b.price);if(!b.state||!isFinite(price))return send(res,400,{});
    db.prices[id]={country:"India",state:String(b.state).slice(0,60),price,unit:String(b.unit||"").slice(0,20),note:String(b.note||"").slice(0,500),ts:Date.now()};save();return send(res,204,"")}
   if(id&&m==="DELETE"&&(col==="prices"||col==="queries")){delete db[col][id];save();return send(res,204,"")}
   return send(res,404,{});
  }
  const f=path.resolve(PUB,p==="/"?"index.html":"."+p),rel=path.relative(PUB,f);
  if(rel===".."||rel.startsWith(".."+path.sep)||path.isAbsolute(rel))return send(res,403,"no","text/plain");
  fs.readFile(f,(e,d)=>e?send(res,404,"Not found","text/plain"):send(res,200,d,MIME[path.extname(f)]||"application/octet-stream"));
 }catch(e){send(res,500,{error:"server error"})}
}).listen(PORT,()=>console.log("Running on http://localhost:"+PORT));
