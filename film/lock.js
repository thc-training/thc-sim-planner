/* Lock screen: 3D films that swap every 90 seconds - the City film, the KAFD film and the old KAFD view (3D).
   On 31 December and 1 January (Riyadh time) the New Year show joins them as an extra turn.
   Settings, or "Keep this one" on the lock screen, fixes one of them (localStorage lockScene: both, film, kafd, old or drawn).
   "drawn" is the original lock screen; it is not part of the swap, but can be chosen at any time.
   Films load only while the app is locked. If 3D is missing, too slow or animations are off, the drawn KAFD scene stays. */
(function(){
const EVERY=90000,lv=document.getElementById("lockv");if(!lv)return;
const root=document.documentElement,rm=matchMedia("(prefers-reduced-motion: reduce)");
let cur=null,shown=false,next=null,nextAt=0,since=0,raf=0,last=0,wasLocked=false,act=Date.now(),skip=false,minute=-1,n=0,sum=0,busy=false;
const st=document.createElement("style");st.textContent=`
#lsfilm{position:absolute;inset:0;z-index:2;overflow:hidden;background:#000032;transform:translateX(100%);visibility:hidden;transition:transform .9s cubic-bezier(.6,0,.2,1),visibility 0s .9s}
#lockv.film #lsfilm{transform:none;visibility:visible;transition:transform .9s cubic-bezier(.6,0,.2,1),visibility 0s}
#lsfilm canvas{position:absolute;inset:0;width:100%;height:100%;display:none}#lsfilm canvas.on{display:block}#lsfilm b{position:absolute;inset:0;background:#fff6e6;opacity:0}
#lsfilm i{position:absolute;inset:0;background:#000032;opacity:0}
#lsfilm::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,50,.6),rgba(0,0,50,.2) 30%,transparent 44%)}
html.screen #lsfilm::after{display:none}
#lockv.filmon .lsscene,#lockv.filmon .lsrain,#lockv.filmon>.thcheli{display:none!important}
#lockv.film .lsflash,#lockv.film #lscap{display:none}#lfcap{display:none}#lockv.film #lfcap{display:block;bottom:50px;color:rgba(245,245,245,.85);text-shadow:0 1px 4px rgba(0,0,30,.9)}
#lsdots{position:absolute;z-index:3;left:50%;bottom:6px;transform:translateX(-50%);display:flex;align-items:center;background:rgba(0,0,50,.62);border-radius:99px}
#lsdots .k{font-size:12px;line-height:36px;padding:0 12px;white-space:nowrap;cursor:pointer;color:#F5F5F5;opacity:.8;text-shadow:0 1px 4px rgba(0,0,30,.9)}#lsdots .k:hover{opacity:1}#lsdots .k[aria-pressed=true]{opacity:1;color:#FF9A66}#lsdots .k:focus-visible{outline:2px solid #fff;outline-offset:-4px}
#lsdots .d{width:36px;height:36px;min-height:0;padding:0;border:0!important;background:transparent none!important;box-shadow:none!important;transform:none!important;cursor:pointer;display:grid;place-items:center}
#lsdots .d::before{content:"";width:9px;height:9px;border-radius:9px;background:rgba(245,245,245,.45);transition:width .3s,background .3s}
#lsdots .d[aria-pressed=true]::before{width:24px;background:#FF4100}#lsdots .d:focus-visible{outline:2px solid #fff;outline-offset:-4px}
html.screen #lsdots{display:none}
body.lkview{overflow:hidden}body.lkview #lockv.ls2{display:block}body.lkview .shell{visibility:hidden}body.lkview .lsmain,body.lkview .lscard,body.lkview .lshud,body.lkview #lsdots .d,body.lkview #npanel{display:none!important}body.lkview #lsfilm::after{display:none}body.lkview .lstop{visibility:hidden}
#lsview{display:none;position:absolute;z-index:5;top:max(14px,env(safe-area-inset-top));left:36px;right:14px;justify-content:center;flex-wrap:wrap;gap:6px;pointer-events:none}body.lkview #lsview{display:flex}
#lsview button{pointer-events:auto;min-height:44px;padding:0 16px;border-radius:99px;border:1px solid rgba(210,190,170,.3);background:rgba(0,0,50,.72);color:#F5F5F5;font-size:14px;box-shadow:none;transform:none}#lsview button[aria-pressed=true]{background:#FF4100;border-color:#FF4100;color:#fff}#lsview button:focus-visible{outline:2px solid #fff;outline-offset:2px}#lsview button[hidden]{display:none}
#lsview p{flex-basis:100%;margin:4px 0 0;text-align:center;color:#F5F5F5;font-size:14px;text-shadow:0 1px 4px rgba(0,0,30,.9)}
@media (max-width:1100px){#lockv #lscap{bottom:50px}}
@media (max-width:760px){#lockv.film #lfcap{bottom:42px}#lsfilm::after{background:linear-gradient(180deg,transparent 45%,rgba(0,0,50,.75) 75%)}}`;document.head.appendChild(st);
const box=document.createElement("div");box.id="lsfilm";box.setAttribute("aria-hidden","true");box.innerHTML="<b></b><i></i>";
const strip=lv.querySelector(".lsstrip");strip?lv.insertBefore(box,strip):lv.appendChild(box);
const [wh,dip]=box.children,cap=document.createElement("div");cap.className="lscap";cap.id="lfcap";lv.appendChild(cap);
/* the engines: each has its own canvas and is built once, the first time it is needed */
const ENG={
 city:{src:["film/city.js"],api:()=>City,start(s){if(nyOK)s==="ny"?NewYear.on():NewYear.off();City.seek(s==="ny"?NewYear.T0:45.5)},sky(h,a,b){cur==="ny"?City.sky(21,6.7,17.5):City.sky(h,a,b)},before(){if(cur==="ny"&&City.t>=NewYear.T1-.06)City.seek(NewYear.T0)},cap:()=>cur==="ny"?NewYear.cap:City.cap,white:()=>cur==="ny"?NewYear.white:0},
 kafd:{src:["film/kafd.js"],api:()=>Kafd,start(s){Kafd.classic=s==="old";Kafd.seek(part(s)*Kafd.PART)},sky:(h,a,b)=>Kafd.sky(h,a,b),cap:()=>Kafd.cap+"  ·  © OpenStreetMap"}};
/* a KAFD turn plays two of the seven parts; the next turn carries on from there, so all six stories come round */
function part(s){const k="lockPart_"+s;let i=s==="old"?1:0;try{const v=localStorage.getItem(k);if(v!==null)i=(+v||0)%7;localStorage.setItem(k,(i+2)%7)}catch(e){}return i}
const riyadh=o=>new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Riyadh",hourCycle:"h23",...o}).format(new Date());
const newYear=()=>{const d=riyadh({day:"2-digit",month:"2-digit"});return d==="31/12"||d==="01/01"};
let nyOK=false,nyBad=false,ask=0,pend=0,want=null;const ORDER=["ny","film","kafd","old"],/* "drawn" is the original lock screen: never in the rotation, always there to choose */ALL=[...ORDER,"drawn"],engOf=s=>s==="drawn"?"":s==="film"||s==="ny"?"city":"kafd";
const calm=()=>rm.matches||root.classList.contains("noanim"),real=()=>document.body.classList.contains("locked"),viewing=()=>document.body.classList.contains("lkview"),locked=()=>real()||viewing();
const pref=()=>{try{const v=localStorage.getItem("lockScene");return ALL.includes(v)?v:"both"}catch(e){return"both"}};
const okS=s=>!ENG[engOf(s)].dead&&(s!=="ny"||newYear()&&!nyBad),avail=()=>calm()?[]:ORDER.filter(okS);
const dots=document.createElement("div");dots.id="lsdots";dots.style.display="none";dots.innerHTML='<span class="d" role="button" tabindex="0"></span>'.repeat(5)+'<span class="k" role="button" tabindex="0"></span>';lv.appendChild(dots);
const B=[...dots.children],pin=B[5];
function setPref(v){try{v==="both"?localStorage.removeItem("lockScene"):localStorage.setItem("lockScene",v)}catch(e){}since=Date.now();if(locked()&&v!=="both"&&v!==cur)go(v);paint()}
function paint(){const a=avail(),dr=cur==="drawn",on=a.length>0&&(shown||dr);VB.forEach((b,i)=>{b.hidden=ALL[i]==="drawn"?!a.length:!a.includes(ALL[i]);b.setAttribute("aria-pressed",(want||cur)===ALL[i])});msg.textContent=calm()?"Animations are turned off here, so the still KAFD screen shows.":!a.length?"This device cannot play the 3D films, so the drawn KAFD screen shows.":want||!shown&&!dr?"Loading the 3D film…":"";dots.style.display=on?"":"none";ALL.forEach((s,i)=>{B[i].style.display=s==="drawn"||a.includes(s)?"":"none";B[i].setAttribute("aria-pressed",cur===s);B[i].setAttribute("aria-label",["New Year film","City film","KAFD film","Old KAFD view in 3D","Original lock screen"][i])});const kept=pref()===cur;pin.setAttribute("aria-pressed",kept);pin.textContent=kept?"✓ Always this one":"Keep this one"}
/* "See it now": the lock screen without locking, with a button for each film */
const NAMES=["New Year","Riyadh City","KAFD","Old KAFD view (3D)","Original"],bar=document.createElement("div");bar.id="lsview";bar.innerHTML=NAMES.map((n,i)=>`<button type="button" data-i="${i}">${n}</button>`).join("")+'<button type="button" data-x="1">✕ Close</button><p role="status"></p>';lv.appendChild(bar);
const VB=[...bar.querySelectorAll("[data-i]")],msg=bar.querySelector("p");let back=null;
bar.onclick=e=>{const b=e.target.closest("button");if(!b)return;b.dataset.x?endView():go(ALL[+b.dataset.i])};
function view(){if(real()||viewing())return;back=document.activeElement;document.body.classList.add("lkview");tick();paint();bar.querySelector("[data-x]").focus()}
function endView(){if(!viewing())return;document.body.classList.remove("lkview");tick();try{back&&back.isConnected&&back.focus()}catch(e){}back=null}
document.addEventListener("click",e=>{if(e.target.closest("[data-lsview]"))view()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&viewing()){e.preventDefault();e.stopPropagation();endView()}},true);
const scripts={};const script=u=>scripts[u]||(scripts[u]=new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=()=>{s.remove();delete scripts[u];no(new Error(u))};document.head.appendChild(s)}));
function load(id){const e=ENG[id];return e.p||(e.p=(async()=>{
 try{if(!window.THREE)await script("lib/three.min.js");await script("film/liveries.js");for(const u of e.src)await script(u);try{await Promise.all([document.fonts.load("800 112px InterV"),document.fonts.load("800 100px Jakarta","2027")])}catch(x){}
  const cv=document.createElement("canvas");box.insertBefore(cv,wh);e.cv=cv;if(!e.api().init(cv))throw new Error("no 3D");e.init&&e.init();cv.addEventListener("webglcontextlost",x=>{x.preventDefault();kill(id)});e.ready=true;return true}
 catch(x){kill(id);return false}})())}
/* an engine that fails or is too slow is dropped; if the light one is too slow, the heavy one is not tried */
function kill(id,slow){const e=ENG[id];if(e.dead)return;e.dead=true;e.ready=false;if(e.cv)e.cv.remove();if(slow&&id!=="kafd")ENG.kafd.dead=true;if(cur&&engOf(cur)===id||!avail().length){cur=null;next=null;const a=avail();a.length&&locked()?go(a[0]):hide()}paint()}
function size(){for(const k in ENG)if(ENG[k].ready)ENG[k].api().size(lv.clientWidth,lv.clientHeight,!root.classList.contains("screen")&&!viewing())}
function sky(f){const e=cur&&ENG[engOf(cur)];if(!e||!e.ready)return;const p=riyadh({hour:"2-digit",minute:"2-digit"}).split(":"),m=p[0]*60+ +p[1];if(m===minute&&!f)return;minute=m;
 const d=new Date(),c=Math.cos(2*Math.PI*((d-new Date(d.getFullYear(),0,0))/864e5+10)/365);e.sky(m/60,5.95+.75*c,18.2-.7*c)}
/* change scene: load it if needed while the present one keeps playing, dip to dark, then switch */
async function go(s){if(s==="drawn"){hide();cur=s;since=Date.now();paint();return}const id=engOf(s),q=++ask;if(!okS(s))return;want=s;setTimeout(paint);since=Date.now();if(!ENG[id].ready){pend++;const k=await load(id);pend--;if(!k)return}if(s==="ny"&&!nyOK){pend++;try{await script("film/newyear.js");if(!nyOK){NewYear.init();nyOK=true}}catch(x){nyBad=true}pend--;if(nyBad){setTimeout(tick,300);return}}if(q!==ask||!locked()||calm()){return}if(cur===s&&shown){next=null;paint();return}if(!shown||!cur){enter(s);return}next=s;nextAt=performance.now();run()}
let hideT;function enter(s){const e=ENG[engOf(s)];cur=s;want=null;next=null;since=Date.now();for(const k in ENG)if(ENG[k].cv)ENG[k].cv.classList.toggle("on",ENG[k]===e);e.start(s);size();sky(true);n=sum=0;last=0;wh.style.opacity=0;
 if(!shown){shown=true;clearTimeout(hideT);lv.classList.add("film");hideT=setTimeout(()=>{if(shown)lv.classList.add("filmon")},950)}paint();run()}
function hide(){want=null;shown=false;cur=null;next=null;ask++;clearTimeout(hideT);lv.classList.remove("filmon","film");paint()}
function first(){const p=pref(),a=avail();return p==="drawn"?p:p!=="both"&&a.includes(p)?p:a[0]}
function step1(d){const a=avail();if(a.length<2)return;go(a[(a.indexOf(cur)+d+a.length)%a.length])}
function run(){if(!raf&&shown&&locked()&&!document.hidden){last=0;raf=requestAnimationFrame(frame)}}
function frame(now){raf=0;if(!shown||!cur||!locked()||document.hidden)return;raf=requestAnimationFrame(frame);
 /* after 10 quiet minutes draw every second frame, to keep the computer cool */
 if(Date.now()-act>600000&&(skip=!skip))return;
 const id=engOf(cur),e=ENG[id];if(!e.ready)return;const A=e.api(),real=last?now-last:0,dt=last?Math.min(.05,real/1000):.016;last=now;
 /* a computer without 3D graphics: go back to the drawn scene quickly */
 if(real&&real<1500){n++;sum+=real;if(n===30){if(sum/n>130&&!window.__filmForce)return kill(id,true);n=sum=0}}
 const x=next?Math.min(1,(now-nextAt)/450):0;if(next&&x>=1){dip.style.opacity=1;return enter(next)}
 e.before&&e.before();A.step(dt);dip.style.opacity=Math.max(A.fade,x).toFixed(2);wh.style.opacity=e.white?(+e.white()).toFixed(2):0;const t=e.cap?e.cap():A.cap;if(cap.textContent!==t)cap.textContent=t;if(A.tooSlow>3)kill(id,true)}
/* get the next film ready early, so the swap does not wait */
function ahead(){if(busy||pref()!=="both"||!shown||Date.now()-since<9000)return;const a=avail(),s=a[(a.indexOf(cur)+1)%a.length],id=s&&engOf(s);if(!id||ENG[id].ready||ENG[id].p)return;busy=true;const f=()=>load(id).then(()=>{busy=false;n=sum=0;last=0});window.requestIdleCallback?requestIdleCallback(f,{timeout:4000}):setTimeout(f,50)}
let day=newYear();function tick(){if(real()&&viewing()){document.body.classList.remove("lkview");size()}const l=locked();if(l&&!wasLocked){wasLocked=true;if(!calm()){const s=first();s&&go(s)}}else if(!l&&wasLocked){wasLocked=false;hide()}
 if(!l||document.hidden)return;if(calm()){if(shown)hide();return}if(day!==newYear()){day=!day;if(cur==="ny"){go("film");return}paint()}
 if(!shown){if(cur==="drawn"){if(pref()==="both"&&!want&&avail().length&&Date.now()-since>=EVERY)go(avail()[0]);return}if(!busy&&!pend&&first())go(first());return}if(pref()==="both"&&!next&&Date.now()-since>=EVERY)step1(1);ahead();sky();run()}
ALL.forEach((s,i)=>B[i].onclick=()=>go(s));pin.onclick=()=>setPref(pref()===cur?"both":cur);
dots.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.target.click()}});
let x0=null,y0=0;lv.addEventListener("touchstart",e=>{x0=e.touches.length===1&&!e.target.closest(".lscard")?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
lv.addEventListener("touchend",e=>{if(x0==null||!shown&&cur!=="drawn")return;const t=e.changedTouches[0],dx=t.clientX-x0;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(t.clientY-y0))step1(dx<0?1:-1);x0=null},{passive:true});
["pointermove","keydown","pointerdown"].forEach(e=>document.addEventListener(e,()=>{act=Date.now()},{passive:true}));
addEventListener("resize",size);document.addEventListener("visibilitychange",tick);new MutationObserver(tick).observe(document.body,{attributes:true,attributeFilter:["class"]});
setInterval(tick,1000);tick();
window.lockScene={get:pref,set:setPref,view};
/* direct link: …/#lockscreen opens the view */
const link=()=>{if(location.hash==="#lockscreen"){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}view()}};addEventListener("hashchange",link);setTimeout(link,300);
window.__film={go,get cur(){return cur},get shown(){return shown},get eng(){return cur&&engOf(cur)},get state(){return Object.keys(ENG).map(k=>k+":"+(ENG[k].dead?"dead":ENG[k].ready?"ready":"-")).join(" ")},age(ms){since-=ms;tick()}};
})();
