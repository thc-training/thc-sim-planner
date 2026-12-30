/* Lock screen rotation: the 3D City film and the drawn KAFD scene swap every 5 minutes.
   Settings, or "Keep this one" on the lock screen, fixes one of them (localStorage lockScene: both, film or kafd).
   The film loads only while the app is locked. If 3D is missing, too slow or animations are off, the drawn scene stays. */
(function(){
const EVERY=300000,lv=document.getElementById("lockv");if(!lv)return;
const root=document.documentElement,rm=matchMedia("(prefers-reduced-motion: reduce)");
let ready=false,loading=false,dead=false,film=false,since=0,raf=0,last=0,wasLocked=false,act=Date.now(),skip=false,minute=-1,want=true,n=0,sum=0;
const st=document.createElement("style");st.textContent=`
#lsfilm{position:absolute;inset:0;z-index:2;overflow:hidden;background:#000032;transform:translateX(100%);visibility:hidden;transition:transform .9s cubic-bezier(.6,0,.2,1),visibility 0s .9s}
#lockv.film #lsfilm{transform:none;visibility:visible;transition:transform .9s cubic-bezier(.6,0,.2,1),visibility 0s}
#lsfilm canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
#lsfilm i{position:absolute;inset:0;background:#000032;opacity:0}
#lsfilm::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,50,.6),rgba(0,0,50,.2) 30%,transparent 44%)}
html.screen #lsfilm::after{display:none}
#lockv.filmon .lsscene,#lockv.filmon .lsrain,#lockv.filmon>.thcheli{display:none!important}
#lockv.film .lsflash,#lockv.film #lscap{display:none}#lfcap{display:none}#lockv.film #lfcap{display:block;color:rgba(245,245,245,.85);text-shadow:0 1px 4px rgba(0,0,30,.9)}
#lsdots{position:absolute;z-index:3;left:50%;bottom:6px;transform:translateX(-50%);display:flex;align-items:center;background:rgba(0,0,50,.62);border-radius:99px}
#lsdots .k{font-size:12px;line-height:36px;padding:0 12px;white-space:nowrap;cursor:pointer;color:#F5F5F5;opacity:.8;text-shadow:0 1px 4px rgba(0,0,30,.9)}#lsdots .k:hover{opacity:1}#lsdots .k[aria-pressed=true]{opacity:1;color:#FF9A66}#lsdots .k:focus-visible{outline:2px solid #fff;outline-offset:-4px}
#lsdots .d{width:36px;height:36px;min-height:0;padding:0;border:0!important;background:transparent none!important;box-shadow:none!important;transform:none!important;cursor:pointer;display:grid;place-items:center}
#lsdots .d::before{content:"";width:9px;height:9px;border-radius:9px;background:rgba(245,245,245,.45);transition:width .3s,background .3s}
#lsdots .d[aria-pressed=true]::before{width:24px;background:#FF4100}#lsdots .d:focus-visible{outline:2px solid #fff;outline-offset:-4px}
html.screen #lsdots{display:none}
@media (max-width:760px){#lockv.film #lfcap{bottom:42px}#lsfilm::after{background:linear-gradient(180deg,transparent 45%,rgba(0,0,50,.75) 75%)}}`;document.head.appendChild(st);
const box=document.createElement("div");box.id="lsfilm";box.setAttribute("aria-hidden","true");box.innerHTML="<canvas></canvas><i></i>";
const strip=lv.querySelector(".lsstrip");strip?lv.insertBefore(box,strip):lv.appendChild(box);
const cap=document.createElement("div");cap.className="lscap";cap.id="lfcap";lv.appendChild(cap);
const dots=document.createElement("div");dots.id="lsdots";dots.hidden=true;dots.style.display="none";dots.innerHTML='<span class="d" role="button" tabindex="0" aria-label="City film"></span><span class="d" role="button" tabindex="0" aria-label="KAFD scene"></span><span class="k" role="button" tabindex="0"></span>';lv.appendChild(dots);
const cv=box.firstChild,dip=box.lastChild,B=[...dots.children],pin=B[2];
const pref=()=>{try{const v=localStorage.getItem('lockScene');return v==='film'||v==='kafd'?v:'both'}catch(e){return'both'}};
function setPref(v){try{v==='both'?localStorage.removeItem('lockScene'):localStorage.setItem('lockScene',v)}catch(e){}if(v!=='both')window.__scenHold=false;since=Date.now();paint()}
function paint(){const ok=!dead&&!calm(),kept=pref()===(film?'film':'kafd');dots.hidden=!ok;dots.style.display=ok?'':'none';B[0].setAttribute('aria-pressed',film);B[1].setAttribute('aria-pressed',!film);pin.setAttribute('aria-pressed',kept);pin.textContent=kept?'✓ Always this one':'Keep this one'}
const locked=()=>document.body.classList.contains("locked"),calm=()=>rm.matches||root.classList.contains("noanim"),usable=()=>ready&&!dead&&!calm();
const script=u=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no(new Error(u))};document.head.appendChild(s)});
async function load(){if(ready||loading||dead)return;loading=true;
 try{if(!window.THREE)await script("lib/three.min.js");await script("film/liveries.js");await script("film/city.js");try{await document.fonts.load('800 112px InterV')}catch(e){}
  if(!City.init(cv))throw new Error("no 3D");cv.addEventListener("webglcontextlost",e=>{e.preventDefault();kill()});ready=true;size();sky(true);if(locked()&&!calm()&&want)show(true)}
 catch(e){dead=true}loading=false;paint()}
function kill(){dead=true;show(false)}
function size(){if(ready)City.size(lv.clientWidth,lv.clientHeight,!root.classList.contains("screen"))}
function sky(f){const p=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Riyadh",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date()).split(":"),m=p[0]*60+ +p[1];if(m===minute&&!f)return;minute=m;
 const d=new Date(),c=Math.cos(2*Math.PI*((d-new Date(d.getFullYear(),0,0))/864e5+10)/365);City.sky(m/60,5.95+.75*c,18.2-.7*c)}
function nextStory(){const f=window.__fleet;if(!f)return;let i=0;try{i=(+localStorage.getItem('lockStory')||0)%f.SCEN.length;localStorage.setItem('lockStory',(i+1)%f.SCEN.length)}catch(e){}window.__scenHold=true;f.loadScen(i)}
let hideT;function show(on){on=on&&usable();since=Date.now();if(on&&!film){City.seek(45.5);size();sky(true)}const back=film&&!on;film=on;clearTimeout(hideT);
 /* while swapping, each KAFD turn plays the next of its six flight stories, so all six come round within an hour */
 if(back&&usable()&&locked()&&pref()==='both')nextStory();else if(!on)window.__scenHold=false;
 if(on)hideT=setTimeout(()=>{if(film)lv.classList.add("filmon")},950);else lv.classList.remove("filmon");
 lv.classList.toggle("film",on);paint();run()}
function pick(f){want=f;if(f&&!ready)load();else show(f)}
function run(){if(!raf&&film&&locked()&&!document.hidden){last=0;raf=requestAnimationFrame(frame)}}
function frame(now){raf=0;if(!film||!locked()||document.hidden)return;raf=requestAnimationFrame(frame);
 /* after 10 quiet minutes draw every second frame, to keep the computer cool */
 if(Date.now()-act>600000&&(skip=!skip))return;
 const real=last?now-last:0,dt=last?Math.min(.05,real/1000):.016;last=now;
 /* a computer without 3D graphics: go back to the drawn scene quickly */
 if(real&&real<1500){n++;sum+=real;if(n===30){if(sum/n>130&&!window.__filmForce)return kill();n=sum=0}}
 City.step(dt);dip.style.opacity=City.fade.toFixed(2);if(cap.textContent!==City.cap)cap.textContent=City.cap;if(City.tooSlow>3)kill()}
function tick(){const l=locked();if(l&&!wasLocked){wasLocked=true;pick(pref()!=='kafd')}else if(!l&&wasLocked){wasLocked=false;if(film)show(false)}
 if(!l)return;if(film&&calm())return show(false);if(dots.hidden===(!dead&&!calm()))paint();if(!ready)return;if(usable()&&pref()==='both'&&Date.now()-since>=EVERY)show(!film);if(film)sky();run()}
B[0].onclick=()=>pick(true);B[1].onclick=()=>pick(false);pin.onclick=()=>{const c=film?'film':'kafd';setPref(pref()===c?'both':c)};
dots.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.click()}});
let x0=null,y0=0;lv.addEventListener("touchstart",e=>{x0=e.touches.length===1&&!e.target.closest(".lscard")?e.touches[0].clientX:null;y0=e.touches[0].clientY},{passive:true});
lv.addEventListener("touchend",e=>{if(x0==null||dead||calm())return;const t=e.changedTouches[0],dx=t.clientX-x0;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(t.clientY-y0))pick(!film);x0=null},{passive:true});
["pointermove","keydown","pointerdown"].forEach(e=>document.addEventListener(e,()=>{act=Date.now()},{passive:true}));
addEventListener("resize",size);document.addEventListener("visibilitychange",tick);new MutationObserver(tick).observe(document.body,{attributes:true,attributeFilter:["class"]});
setInterval(tick,1000);tick();
window.lockScene={get:pref,set:setPref};
window.__film={show,get on(){return film},get ready(){return ready},get dead(){return dead},age(ms){since-=ms;tick()}};
})();
