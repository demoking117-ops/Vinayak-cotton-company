const $=id=>document.getElementById(id),el=(g,c,x)=>{const e=document.createElement(g);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
let lang="hi";try{lang=localStorage.getItem("lang")||"hi"}catch(e){}
try{const th=localStorage.getItem("theme");if(th)document.documentElement.dataset.theme=th}catch(e){}
const T={
en:{title:"Vinayak Cotton Company",site:"Website",login:"Admin Login",pw:"Password",loginBtn:"Login",wrong:"Wrong password",logout:"Logout",chgPw:"Change password",newPw:"New password (min 8 characters)",cfPw:"Confirm password",short:"Password must be at least 8 characters",mismatch:"Passwords do not match",pwDone:"Password changed",adminPanel:"Admin Panel",state:"State",price:"Price",unit:"Unit",note:"Message about cotton",post:"Post / Update",clear:"Clear",edit:"Edit",del:"Delete",conf:"Tap Delete again to confirm",saved:"Saved",need:"Enter state and price",count:"Prices",high:"Highest",low:"Lowest",avg:"Average",qCount:"Queries",last:"Last update",chart:"Price by state",empty:"No prices yet.",noQ:"No queries yet.",back:"Back to admin",tabs:{dash:"Dashboard",post:"Post price",prices:"All prices",q:"Queries"}},
hi:{title:"विनायक कॉटन कंपनी",site:"वेबसाइट",login:"एडमिन लॉगिन",pw:"पासवर्ड",loginBtn:"लॉगिन",wrong:"गलत पासवर्ड",logout:"लॉगआउट",chgPw:"पासवर्ड बदलें",newPw:"नया पासवर्ड (कम से कम 8 अक्षर)",cfPw:"पासवर्ड दोबारा लिखें",short:"पासवर्ड कम से कम 8 अक्षर का हो",mismatch:"पासवर्ड मेल नहीं खाते",pwDone:"पासवर्ड बदल गया",adminPanel:"एडमिन पैनल",state:"राज्य",price:"भाव",unit:"इकाई",note:"कपास के बारे में संदेश",post:"पोस्ट / अपडेट",clear:"साफ़ करें",edit:"बदलें",del:"हटाएं",conf:"पक्का करने के लिए फिर से हटाएं दबाएं",saved:"सेव हो गया",need:"राज्य और भाव लिखें",count:"भाव",high:"सबसे ज़्यादा",low:"सबसे कम",avg:"औसत",qCount:"सवाल",last:"आख़िरी अपडेट",chart:"राज्य के अनुसार भाव",empty:"अभी कोई भाव नहीं।",noQ:"अभी कोई सवाल नहीं।",back:"एडमिन पर वापस",tabs:{dash:"डैशबोर्ड",post:"भाव डालें",prices:"सभी भाव",q:"सवाल"}}};
const t=k=>T[lang][k]??k,fmt=n=>Number(n).toLocaleString("en-IN"),TK=()=>sessionStorage.getItem("tk")||"";
let tt;function toast(m){const e=$("toast");e.textContent=m;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),2600)}
const err=e=>toast((e&&e.message)||String(e));
async function api(m,u,b){const r=await fetch(u,{method:m,headers:{"Content-Type":"application/json",Authorization:"Bearer "+TK()},body:b?JSON.stringify(b):undefined});
 if(r.status===401){if(!location.pathname.endsWith("login.html")){sessionStorage.removeItem("tk");location.href="login.html"}throw new Error(t("wrong"))}
 if(!r.ok)throw new Error("Error "+r.status);return r.status===204?null:r.json()}
function guard(){if(!TK())location.href="login.html"}
function initPage(onLang){
 const ap=()=>{document.documentElement.lang=lang;document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));$("lang").textContent=lang==="en"?"हिन्दी":"English";onLang&&onLang()};
 $("lang").onclick=()=>{lang=lang==="en"?"hi":"en";try{localStorage.setItem("lang",lang)}catch(e){}ap()};
 document.querySelectorAll(".logo img").forEach(i=>i.src="logo.jpg");ap();
}
