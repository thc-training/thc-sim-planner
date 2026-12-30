/* New Year show: an add-on for the City film. Flags under the fleet, fireworks, drone lights, coloured smoke. */
window.NewYear=(()=>{
const T=THREE,V=(x,y,z)=>new T.Vector3(x,y,z),lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>{t=cl(t);return t*t*(3-2*t)};
const T0=45.5,T1=93;const CUE={over:51.6,ignite:61.4,flag:71.4,boom:80};let c,night=true,shot=0,flags=[],fw,dr,smoke=[],U={t:{value:0},px:{value:1}},flash=[],base=0;
let sd=5;const R=()=>(sd=(sd*16807)%2147483647)/2147483647,rr=(a,b)=>a+R()*(b-a);
const rr3=()=>{const z=rr(-1,1),a=rr(0,6.283),q=Math.sqrt(1-z*z);return[q*Math.cos(a),z,q*Math.sin(a)]};
function flagArt(kind){return c.canv(1536,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#05053d');g.addColorStop(1,'#14145e');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#FF4100';x.fillRect(0,0,w,26);x.fillRect(0,h-26,w,26);
 for(let i=0;i<70;i++){x.fillStyle=['#FFD27A','#FF7D32','#F5F5F5'][i%3];x.globalAlpha=.75;const X=rr(20,w-20),Y=i%2?rr(40,95):rr(h-95,h-40);x.beginPath();x.arc(X,Y,rr(2,6),0,7);x.fill()}x.globalAlpha=1;x.textAlign='center';x.fillStyle='#fff';
 if(kind=='en'){x.font='800 150px Jakarta,Arial,sans-serif';x.fillText('HAPPY NEW YEAR',w/2,238,w-120);x.fillStyle='#FFC25E';x.font='800 200px Jakarta,Arial,sans-serif';x.fillText('2027',w/2,420)}
 if(kind=='ar'){x.direction='rtl';x.font='700 172px Tahoma,"Noto Sans Arabic",Arial,sans-serif';x.fillText('كل عام وأنتم بخير',w/2,265,w-130);x.fillStyle='#FFC25E';x.font='700 150px Tahoma,"Noto Sans Arabic",Arial,sans-serif';x.fillText('٢٠٢٧',w/2,430)}})}
function flag(kind,id,W=96,H=32){const g=new T.PlaneGeometry(W,H,44,8);g.translate(-W/2,-H/2,0);const o=new T.Group(),t=flagArt(kind),m=(side,mp)=>new T.MeshLambertMaterial({map:mp,emissive:0xffffff,emissiveMap:mp,emissiveIntensity:.62,side}),tb=t.clone();tb.wrapS=T.RepeatWrapping;tb.repeat.x=-1;tb.offset.x=1;tb.needsUpdate=true;
 if(kind=='thc'){const im=new Image;im.onload=()=>{const x=t.image.getContext('2d'),k=Math.min(900/(im.width||4),380/(im.height||1));x.drawImage(im,(1536-im.width*k)/2,(512-im.height*k)/2,im.width*k,im.height*k);t.needsUpdate=tb.needsUpdate=true};im.src=LIV.logo}
 o.add(new T.Mesh(g,m(T.FrontSide,t)),new T.Mesh(g,m(T.BackSide,tb)));const ln=new T.Mesh(new T.CylinderGeometry(.35,.35,1,6),new T.MeshBasicMaterial({color:'#cfd2e6'}));o.add(ln);const wt=new T.Mesh(new T.SphereGeometry(2,12,8),c.lam('#FF4100'));wt.position.set(0,-H-2.5,0);o.add(wt);o.children.forEach(q=>q.frustumCulled=false);
 c.scene.add(o);flags.push({o,g,ln,id,W,H,b:g.attributes.position.array.slice(),ph:flags.length*1.7})}
function fireworks(){const N=170,G=5,pos=[],d=[],a=[],col=[],pal=['#ffd27a','#ff6a2a','#ffffff','#ff4d6d','#7ab8ff','#ffb347','#8affc1'],list=[];
 const cx=c.rx(-500)*.5+20,B=(t,x,y,z,s,k)=>{if((t<58||t>77)&&y<500&&Math.abs(x-cx)<390)x=cx+(x<cx?-1:1)*(400+Math.abs(x-cx)*.5);list.push({t,x,y,z,s,k})};
 const K=c.rx(-760)-215;
 for(let t=53;t<58.6;t+=.5)B(t,rr(-700,700),rr(330,480),rr(-1700,-1200),rr(90,140),R()*3|0);
 for(let t=61.8;t<65;t+=.3)B(t,K+rr(-560,-60),rr(330,520),rr(-1500,-1150),rr(90,140),R()*3|0);
 for(let t=65.4;t<70.6;t+=.35)B(t,FX+rr(-520,520),rr(300,480),FZ-rr(700,1000),rr(80,130),R()*3|0);
 for(let t=71.6;t<77;t+=.3){const z=zc(t);B(t,c.rx(z)+rr(430,760),rr(250,430),z+rr(-330,330),rr(60,110),R()*3|0)}
 for(let i=0;i<16;i++)B(CUE.boom+i*.04,-760+i*102,rr(420,640),rr(-1250,-720),rr(130,210),i%3);
 for(let t=80.9;t<T1;t+=.25)B(t,rr(-680,680),rr(420,630),rr(-1300,-700),rr(100,190),R()*3|0);
 for(const b of list){flash.push(b);const c1=new T.Color(pal[R()*pal.length|0]),c2=new T.Color(pal[R()*3|0]);for(let i=0;i<N;i++){let v=rr3();const sp=b.k==1?1:b.k==2?rr(.75,1.05):rr(.86,1.02);if(b.k==1){const an=i/N*6.283;v=[Math.cos(an),Math.sin(an)*.92,Math.sin(an)*.35]}for(let j=0;j<G;j++){pos.push(b.x,b.y,b.z);d.push(v[0]*sp*b.s,v[1]*sp*b.s,v[2]*sp*b.s);a.push(b.t,j,b.k);const q=i%4?c1:c2;col.push(q.r,q.g,q.b)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('d',new T.Float32BufferAttribute(d,3));g.setAttribute('a',new T.Float32BufferAttribute(a,3));g.setAttribute('k',new T.Float32BufferAttribute(col,3));
 fw=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...U,m:{value:c.dotT}},vertexShader:`attribute vec3 d,a,k;uniform float t,px;varying vec3 c;varying float f;void main(){float life=a.z>1.5?3.4:2.5,s=t-a.x-a.y*.045;vec3 p=position;f=0.;if(s>0.&&s<life){float e=1.-exp(-2.6*s);p+=d*e;p.y-=(a.z>1.5?15.:9.)*s*s;f=(1.-smoothstep(life*.45,life,s))*(1.-a.y*.19);f*=(.75+.25*sin(s*38.+d.x))*smoothstep(0.,.22,s);}c=mix(vec3(1.,.96,.86),k,smoothstep(0.,.35,s));vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=f<=0.?0.:clamp(px*(a.z>1.5?15.:13.)*(1.-a.y*.1)/-m.z,2.2,px*.026);}`,fragmentShader:'uniform sampler2D m;varying vec3 c;varying float f;void main(){gl_FragColor=vec4(c*5.,texture2D(m,gl_PointCoord).a*f);}'}));fw.frustumCulled=false;c.scene.add(fw)}
function shape(draw,n,w,h){const cv=document.createElement('canvas');cv.width=640;cv.height=200;const x=cv.getContext('2d');x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';draw(x);const im=x.getImageData(0,0,640,200).data,p=[];for(let y=0;y<200;y+=2)for(let X=0;X<640;X+=2)if(im[(y*640+X)*4+3]>120)p.push([(X/640-.5)*w,(.5-y/200)*h]);const o=[];for(let i=0;i<n;i++)o.push(p[(i*p.length/n)|0]||[0,0]);return o}
const DN=1500;let DS=[],dst=-1;
function drones(){const big=t=>shape(x=>{x.font='800 200px Jakarta,Arial';x.fillText(t,320,110)},DN,760,238),scat=[...Array(DN)].map(()=>[rr(-700,700),rr(-300,-230)]);
 DS=[[0,scat],[CUE.ignite,shape(x=>{x.font='800 190px Jakarta,Arial';x.fillText('2027',320,108)},DN,620,194)],[65,scat],[77.45,big('3')],[78.3,big('2')],[79.15,big('1')],[CUE.boom,shape(x=>{x.font='800 84px Jakarta,Arial';x.fillText('HAPPY',320,52);x.fillText('NEW YEAR',320,146)},DN,680,212)]];
 const k=[];for(let i=0;i<DN;i++){const w=i%5==0;k.push(1,w?1:.62,w?.95:.22)}const g=new T.BufferGeometry(),z=()=>new T.Float32BufferAttribute(new Float32Array(DN*3),3);g.setAttribute('position',z());g.setAttribute('q',z());g.setAttribute('k',new T.Float32BufferAttribute(k,3));
 dr=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...U,m:{value:c.dotT},b:{value:0},v:{value:0}},vertexShader:'attribute vec3 q,k;uniform float b,v,t,px;varying vec3 c;varying float f;void main(){float d=fract(q.x*.137+q.y*.071)*.4,h=smoothstep(d,d+.6,b);vec3 p=mix(position,q,h);p.z+=sin(h*3.14)*60.*fract(q.x*.31);p+=sin(vec3(t*1.3,t*1.7,t)+q.yxz)*1.1;c=k;f=(.6+.4*sin(t*3.+q.x*.3))*v;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(px*17./-m.z,3.,px*.03);}',fragmentShader:'uniform sampler2D m;varying vec3 c;varying float f;void main(){gl_FragColor=vec4(c*3.2,texture2D(m,gl_PointCoord).a*f);}'}));dr.frustumCulled=false;c.scene.add(dr)}
function droneAt(t){let i=DS.length-1;while(t<DS[i][0])i--;if(i!==dst){dst=i;const g=dr.geometry,a=g.attributes.position,q=g.attributes.q,A=DS[Math.max(0,i-1)][1],B=DS[i][1];for(let n=0;n<DN;n++){a.setXYZ(n,A[n][0],A[n][1],0);const b=B[i%2?(n*7)%DN:n];q.setXYZ(n,b[0],b[1],Math.sin(n)*3)}a.needsUpdate=q.needsUpdate=true}
 const u=dr.material.uniforms,e=t-DS[i][0],lit=i==1||i>=3;u.b.value=cl(e/(i>=3?.55:1.1));u.v.value=lit?cl(.25+e*2.5):0;i==1?dr.position.set(KX()+385,470,-1750):dr.position.set(c.rx(-500)*.5+20,365,-900)}
/* ---- the three helicopters, always together: i = 0 AW139, 1 H145, 2 H125 ---- */
const back=u=>{u=cl(u);const k=1.45;return 1+(k+1)*Math.pow(u-1,3)+k*Math.pow(u-1,2)},out=u=>1-Math.pow(1-cl(u),3),zc=t=>-560+60*(t-71);
const KX=()=>c.rx(-760)-215;
/* Real helicopter flying. 3 units = 1 m, so g = 29. Speeds stay under about 100 kt, climbs under about 12 m/s.
   pos() gives only the path; pose() works out the attitude from it: nose down with speed and acceleration, bank only as steep as the turn needs. */
const CUTS=[45.5,52.6,59,65,71,77.4,99],sc=t=>{let k=0;while(k<5&&t>=CUTS[k+1])k++;return k},G=29,gx=z=>95*Math.sin(z/430)+13*Math.sin(z/190+1);
const FX=158.1,FZ=-170,FR=275,OM=.25;
function pos(i,t,k=sc(t)){const L=[0,-1,1][i],A=Math.abs(L),o={x:0,y:0,z:0,flag:0,s:1,on:true};
 if(k==0){ /* low arrival along the highway */
  o.z=-60+150*(t-CUE.over)-A*52-(L>0?14:0);o.x=gx(o.z)+L*46;o.y=74+A*9+Math.sin(t*.8+i*1.9)*3.5}
 else if(k==1){ /* cruise in loose formation, each one easing up and down */
  o.z=560-120*(t-52.6)+[0,58,96][i];o.x=gx(o.z)+[0,-52,50][i];o.y=[128,143,121][i]+Math.sin(t*.75+i*2.1)*7}
 else if(k==2){ /* they rise into view in the hover, then turn on the spot with the pedals */
  const u=ease((t-59.2-[0,.75,1.3][i])/3.7);o.x=KX()+10+L*47+Math.sin(t*.9+i*2)*1.2;o.y=lerp(158,[214,238,226][i],u)+Math.sin(t*1.1+i*1.7)*1.3;o.z=-596-A*6;o.h=-Math.PI/2-(L<0?1.2:-1.2)*ease((t-62.9-A*.25)/2.4)}
 else if(k==3){ /* coordinated turn round Al Faisaliah */
  const a=-.62+OM*(t-65)-[0,.36,.7][i];o.x=FX+Math.sin(a)*FR;o.z=FZ+Math.cos(a)*FR;o.y=[196,212,186][i]+Math.sin(t*.8+i*2)*4}
 else if(k==4){ /* flags on a slow pass */
  o.z=zc(t)+[62,128,-78][i];o.x=gx(o.z);o.y=[208,286,126][i]+Math.sin(t*.85+i*1.6)*8;o.flag=(t-CUE.flag-i*.35)/1.2}
 else{ /* finale: climb in the hover, then hold and drift with gentle ups and downs */
  const d=[.35,0,.7][i],u=ease((t-79.1-d)/6.2);o.x=lerp(120,192,(t-79)/14)+[0,-190,-372][i];o.z=40;o.y=lerp(-25,188,u)+Math.sin((t-79)*.95-i*1.5)*13*ease((t-84)/3);o.flag=(t-83.6-d)/1.3;o.s=1.5;o.h=0;o.on=t>78.6}
 return o}
const wrap=a=>((a+Math.PI)%6.28319+6.28319)%6.28319-Math.PI;
function pose(i,t){const k=sc(t),e=.25,o=pos(i,t,k),a=pos(i,t-e,k),b=pos(i,t+e,k),s=o.s,vx=(b.x-a.x)/(2*e*s),vz=(b.z-a.z)/(2*e*s),ax=(b.x+a.x-2*o.x)/(e*e*s),az=(b.z+a.z-2*o.z)/(e*e*s),v=Math.hypot(vx,vz);
 o.yaw=o.h!==undefined?o.h:Math.atan2(-vz,vx);const f=[Math.cos(o.yaw),-Math.sin(o.yaw)],rt=[-f[1],f[0]];
 const fw=vx*f[0]+vz*f[1],af=ax*f[0]+az*f[1],al=ax*rt[0]+az*rt[1],bank=cl(Math.atan(al/G),-.56,.56)+Math.sin(t*1.3+i*2)*.012,pit=cl(-fw*.00075-af/G*.7,-.26,.2)+Math.sin(t*1.05+i)*.01+(v<20?.03:0);
 o.q=new T.Quaternion().setFromAxisAngle(V(0,1,0),o.yaw).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),pit)).multiply(new T.Quaternion().setFromAxisAngle(V(1,0,0),bank));o.bank=bank;o.pit=pit;o.v=v;return o}
const shake=(a,t0,d=.9)=>{const q=City.t-t0;return q<0||q>d?V(0,0,0):V(Math.sin(q*71),Math.sin(q*83+1),0).multiplyScalar(a*(1-q/d)*(1-q/d))};
const mz=()=>zc(City.t),P0=()=>{const p=pos(0,City.t);return V(p.x,p.y,p.z)},hand=a=>V(Math.sin(City.t*1.1)+.4*Math.sin(City.t*2.7+1),Math.sin(City.t*1.4+2)+.4*Math.sin(City.t*3.1),0).multiplyScalar(a);
const SHOTS=[
 [45.5,()=>V(gx(-60)+9,30,-60).add(hand(.3)).add(shake(1.2,CUE.over-.1,1.1)),()=>{const p=P0(),q=ease((City.t-CUE.over+.75)/1.1);return V(lerp(p.x,gx(-330),q),lerp(p.y-5,120,q),lerp(Math.min(p.z,-150),-330,q))},u=>lerp(17,66,Math.pow(cl((City.t-46.2)/4.9),2)),'Low over King Fahd Road',1.15],
 [52.6,u=>{const p=P0(),a=lerp(.5,1.25,ease(u));return V(p.x+Math.sin(a)*lerp(150,128,u),p.y+lerp(40,26,u),p.z+Math.cos(a)*lerp(165,150,u)).add(hand(.7))},()=>{const p=P0();return V(p.x-4,p.y-6,p.z+22)},58,'AW139, H145 and H125 in formation',1.12],
 [59,u=>V(KX()+lerp(30,16,u),lerp(232,240,u),-462).add(hand(.6)),u=>V(KX()+9,lerp(232,246,u),-760),58,'Rising in front of Kingdom Centre',1.15],
 [65,u=>V(FX+lerp(-55,35,u),lerp(226,214,u),FZ+FR+135).add(hand(.7)),u=>V(FX+lerp(-60,30,ease(u)),188,FZ+60),60,'Turning around Al Faisaliah Tower',1.3],
 [71,u=>{const z=mz();return V(gx(z)-268,lerp(232,214,u),z+lerp(-30,16,u)).add(hand(.6))},()=>{const z=mz();return V(gx(z),192,z-16)},66,'Happy New Year from THC',1.5],
 [77.4,u=>V(c.rx(500)*.4+lerp(10,-10,u),lerp(212,250,ease(u)),lerp(470,600,ease(u))).add(hand(.5)).add(shake(4,CUE.boom,1)),u=>V(c.rx(-500)*.5+20,lerp(272,285,u),-900),54,'Happy New Year 2027',2.2]];

return{T0,T1,pose,
 init(){c=City.ctx;U.px.value=900;flag('en','D1',104,35);flag('thc','D2');flag('ar','D3',104,35);fireworks();drones();flags.forEach(f=>f.o.traverse(o=>o.layers.enable(3)));
  for(const id of['D1','D2','D3']){const h=c.helis.find(x=>x.id==id),l=new T.Sprite(new T.SpriteMaterial({map:c.dotT,color:new T.Color(5,4.6,3.8),transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));l.position.set(15,-1,0);h.o.add(l);h.land=l}this.was=City.SHOTS.slice();this.off()},
 /* the show borrows the City film and gives it back unchanged */
 on(){base=0;City.LOOP=110;City.SHOTS.splice(0,City.SHOTS.length,...SHOTS);City.hook=this.frame;fw.visible=dr.visible=true},
 off(){City.LOOP=90;City.SHOTS.splice(0,City.SHOTS.length,...this.was);City.hook=null;fw.visible=dr.visible=false;flags.forEach(f=>f.o.visible=false);c.helis.forEach(h=>{h.o.visible=true;h.fresh=1;if(h.land)h.land.visible=false});c.U.warm.value.set('#ffc27a')},
 get white(){const t=City.t;let w=0;for(const[a,p]of[[CUE.boom,.7]]){const q=t-a;if(q>=0&&q<.5)w=Math.max(w,p*(1-q/.5))}return w},
 get cap(){const t=City.t;return t>=77.4&&t<CUE.boom?'3 · 2 · 1':City.cap},
 frame(dt,t){U.t.value=t;U.px.value=innerHeight*1.15;const ids=['D1','D2','D3'],P=ids.map((_,i)=>pose(i,t));
  ids.forEach((id,i)=>{const h=c.helis.find(q=>q.id==id),o=P[i];h.o.visible=o.on;h.o.position.set(o.x,o.y,o.z);h.o.quaternion.copy(o.q);h.h.rotation.set(0,0,0);h.yaw=o.yaw;const L=h.land,on=t<52.6?cl((CUE.over-.15-t)*4):t>59&&t<65?.75*cl((64.2-t)/1.1):0;L.visible=on>0;L.scale.setScalar(on*(t<52.6?30:15)*(1+.08*Math.sin(t*50+i)))});
  for(const q of['H','I','A','B','E'])c.helis.find(x=>x.id==q).o.visible=false;for(const q of['C','F','G'])c.helis.find(x=>x.id==q).o.visible=false;
  flags.forEach(f=>{const o=P[ids.indexOf(f.id)],drop=26,fl=o.flag>0?back(o.flag):0;f.o.visible=o.on&&o.flag>0;if(!f.o.visible)return;f.o.position.set(o.x,o.y-drop*(o.s>1?1.25:1),o.z);f.o.rotation.y=o.yaw;f.o.scale.setScalar(o.s);f.o.children[0].scale.x=f.o.children[1].scale.x=Math.max(.02,fl);f.ln.scale.y=drop+f.H+2;f.ln.position.y=(drop-f.H-2)/2;
   const a=f.g.attributes.position,b=f.b,sn=1+2.2*cl(1.6-o.flag*.6);for(let i=0;i<a.count;i++){const x=b[i*3],y=b[i*3+1],k=-x/f.W;a.array[i*3]=x+k*k*2;a.array[i*3+1]=y+Math.sin(t*2.6+x*.06+f.ph)*1.5*k;a.array[i*3+2]=(Math.sin(t*5.2+x*.115+y*.04+f.ph)*2.9*Math.pow(k,.7)+Math.sin(t*8.5+x*.25)*.6*k)*sn}a.needsUpdate=true;f.g.computeVertexNormals()});
  droneAt(t);
  /* the city holds its breath during the count */
  const dark=ease((t-77.4)/.35)*(t<CUE.boom?1:0);let fl=0;for(const b of flash){const q=t-b.t;if(q>0&&q<.5)fl+=(1-q*2)*b.s/150}if(!base)base=c.hemi.intensity;c.hemi.intensity=base*(1-.72*dark)*(1+Math.min(2.4,fl*.6));c.U.warm.value.set('#ffc27a').multiplyScalar(1-.86*dark);c.U.arch.color.setHSL((t*.09)%1,1,.6)}}})();
