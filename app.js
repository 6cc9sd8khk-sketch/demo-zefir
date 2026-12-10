/* Зефир — «Слой за слоем» */
(()=>{
const {$,$$,reduce,fine}=Kit;
Kit.hold=!reduce;
const fmt=n=>Math.round(n).toLocaleString('ru-RU');

/* ---------- шапка ---------- */
const hd=$('#hd');let y0=0;
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>30);hd.classList.toggle('off',y>y0&&y>500);y0=y},{passive:true});

/* ---------- конструктор ---------- */
const S={t:1,f:0,c:'#F7B4C3',d:0};let prevT=1,shown=4500;
const FL=['ваниль-клубника','шоколад-вишня','фисташка-малина','медовик'],FP=[0,500,900,0],TP={1:4500,2:9000,3:15500},DP=[600,900,300];
const cakeEl=$('#cake');
function cake(what){
  const dark=S.c==='#6B3F35',sh=dark?'#4E2C24':'rgba(0,0,0,.08)';
  let g='<ellipse cx="150" cy="282" rx="128" ry="11" fill="#4A2C32" opacity=".12"/><rect x="34" y="268" width="232" height="10" rx="5" fill="#fff" stroke="#F3D9D3" stroke-width="2"/>';
  const T=[[50,70],[75,52],[100,44]];let top=268;
  for(let i=0;i<S.t;i++){const x=T[i][0],w=300-2*x,h=T[i][1];top-=h;
    const n=Math.round(w/20);let wave='';for(let k=0;k<n;k++)wave+='q5 10 10 0 t10 0 ';
    g+=`<g class="tier" data-i="${i}"><rect class="cr" x="${x}" y="${top}" width="${w}" height="${h}" rx="10" style="fill:${S.c}"/><rect x="${x}" y="${top+h-10}" width="${w}" height="10" rx="5" fill="${sh}"/><path d="M${x} ${top+8} ${wave}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".9"/></g>`}
  g+='<g class="dec">';
  if(S.d===0)g+=[0,1,2].map(k=>`<circle cx="${130+k*20}" cy="${top-8}" r="9" fill="#E23A5B"/>`).join('');
  if(S.d===1)g+=[0,1,2].map(k=>`<g transform="translate(${125+k*25} ${top-10})">${[0,72,144,216,288].map(a=>`<ellipse rx="5" ry="9" transform="rotate(${a}) translate(0 -7)" fill="#fff"/>`).join('')}<circle r="4" fill="#F6C343"/></g>`).join('');
  if(S.d===2)g+=`<text x="150" y="${top+(S.t===1?40:30)}" text-anchor="middle" font-family="Yeseva One" font-size="20" fill="${dark?'#fff':'#4A2C32'}">С днём рождения!</text>`;
  g+='</g>';
  cakeEl.innerHTML=g;
  const sz=Math.max(296-(top-60),250),yy=296-sz;cakeEl.setAttribute('viewBox',`${150-sz/2} ${yy} ${sz} ${sz}`);
  const p=TP[S.t]+FP[S.f]*S.t+DP[S.d];
  if(!reduce&&what){
    if(what==='t'&&S.t>prevT)gsap.from($$('#cake .tier').slice(prevT),{y:-160,scaleY:1.25,transformOrigin:'50% 100%',duration:.9,ease:'bounce.out',stagger:.12});
    if(what==='t'&&S.t<prevT)gsap.from('#cake .tier',{scaleX:1.06,transformOrigin:'50% 100%',duration:.5,ease:'elastic.out(1,.4)'});
    if(what==='c')gsap.from('#cake .cr',{scaleY:.9,transformOrigin:'50% 100%',duration:.6,ease:'elastic.out(1,.35)',stagger:.05});
    if(what==='d'||what==='t')gsap.from('#cake .dec > *',{y:-80,opacity:0,duration:.7,ease:'bounce.out',stagger:.08,delay:what==='t'?.4:0});
    if(what==='f')gsap.fromTo('#stage',{rotate:-1.5},{rotate:0,duration:.6,ease:'elastic.out(1,.3)'});
  }
  prevT=S.t;
  const o={v:shown};gsap.to(o,{v:p,duration:reduce||!what?0:.7,ease:'power3.out',onUpdate:()=>{$('#pr').textContent=fmt(o.v);$('#stp').textContent=fmt(o.v)+' RSD'}});shown=p;
  $('#sum').textContent=`Ваш торт: ${S.t} ${S.t==1?'ярус':'яруса'}, ${FL[S.f]} — ${fmt(p)} RSD`;
}
$$('[data-o]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('on'))return;
  g.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));const o=g.dataset.o;S[o]=o==='c'?b.dataset.v:+b.dataset.v;cake(o)}));
cake();

/* ---------- меню ---------- */
const M=[['Морковный','p0','Крем-чиз и орехи, 1,5 кг',4200],['Конфетти','p9','Бисквит, вишня, сливки',3600],['Праздничный','p10','Мастика и живые цветы',9900],['Макарон ×12','p22','Малина, фисташка, ваниль',1800]];
$('#mn').innerHTML=M.map(([n,c,d,p])=>`<article class="mi" data-cur="В заказ"><div class="im"><img src="img/${c}.webp" alt="${n}" loading="lazy"></div><h3>${n}</h3><p>${d}</p><b>${fmt(p)} RSD</b></article>`).join('');
$$('.mi').forEach((m,i)=>m.addEventListener('click',()=>{$('#f textarea').value=`Хочу «${M[i][0]}»`;$('#f textarea').dispatchEvent(new Event('input'));Kit.scrollTo($('#order'))}));
if(fine)$$('.mi').forEach(m=>{const rx=gsap.quickTo(m,'rotationX',{duration:.5}),ry=gsap.quickTo(m,'rotationY',{duration:.5});
  m.addEventListener('mousemove',e=>{const r=m.getBoundingClientRect();ry(((e.clientX-r.left)/r.width-.5)*16);rx(-((e.clientY-r.top)/r.height-.5)*16)});
  m.addEventListener('mouseleave',()=>{rx(0);ry(0)})});

/* ---------- заказ ---------- */
const d=new Date();d.setDate(d.getDate()+3);$('#dt').min=d.toISOString().slice(0,10);
$('#f').addEventListener('submit',e=>{e.preventDefault();let ok=true;
  e.target.querySelectorAll('[required]').forEach(i=>{const b=!i.value.trim();i.classList.toggle('err',b);if(b)ok=false});
  if(!ok)return;e.target.hidden=true;const o=$('#ok');o.hidden=false;ScrollTrigger.refresh();
  if(!reduce){gsap.from(o,{scale:.7,rotate:-4,opacity:0,duration:.9,ease:'back.out(2)'});sprinkle(o,30)}});

/* посыпка */
const SC=['#E23A5B','#BFE6D6','#D9CCF5','#F6C343','#fff','#E27D97'];
function sprinkle(host,n){const r=host.getBoundingClientRect();
  for(let i=0;i<n;i++){const s=document.createElement('i');Object.assign(s.style,{position:'fixed',left:r.left+r.width/2+'px',top:r.top+r.height/3+'px',width:'6px',height:'16px',borderRadius:'4px',background:SC[i%6],zIndex:100,pointerEvents:'none'});
    document.body.append(s);gsap.to(s,{x:gsap.utils.random(-300,300),y:gsap.utils.random(-260,200),rotate:gsap.utils.random(-540,540),opacity:0,duration:gsap.utils.random(1.2,2),ease:'power3.out',onComplete:()=>s.remove()})}}

if(reduce){$('#pl').remove();gsap.set('#frr',{attr:{height:170}});return}

/* ---------- прелоадер: крем стекает вниз ---------- */
const hs=new SplitText('#hh',{type:'lines,words',mask:'lines'});
gsap.set(hs.words,{yPercent:115});
gsap.set(['.hero-k','.hero-p','.hero-a','.hd'],{opacity:0,y:24});
gsap.set('.hv-arch',{clipPath:'inset(100% 0 0 0 round 999px 999px 40px 40px)'});
gsap.set('.hv-arch img',{scale:1.3});
gsap.set(['.hv-mac','.hv-st','.hv-dot'],{scale:0});
Kit.stop();
const dots=$('#pld');let dn=0;const di=setInterval(()=>dots.textContent='.'.repeat(1+dn++%3),260);
gsap.timeline({delay:.9})
 .to('#plc',{yPercent:110,duration:1.2,ease:'power3.in'})
 .add(()=>{clearInterval(di);$('#pl').remove();Kit.start();Kit.release();intro()},'-=.45');
function intro(){
  gsap.timeline()
   .to(hs.words,{yPercent:0,duration:1.2,stagger:.06,ease:'expo.out'})
   .to(['.hd','.hero-k','.hero-p','.hero-a'],{opacity:1,y:0,duration:1,stagger:.07,ease:'expo.out'},.15)
   .to('.hv-arch',{clipPath:'inset(0% 0 0 0 round 999px 999px 40px 40px)',duration:1.4,ease:'expo.inOut'},0)
   .to('.hv-arch img',{scale:1,duration:2,ease:'expo.out'},.2)
   .to(['.hv-mac','.hv-st','.hv-dot'],{scale:1,duration:1,stagger:.1,ease:'elastic.out(1,.5)'},.8);
}
/* параллакс за мышью */
if(fine){const items=$$('#hv [data-d]').map(el=>({d:+el.dataset.d,x:gsap.quickTo(el,'x',{duration:.7,ease:'power3'}),y:gsap.quickTo(el,'y',{duration:.7,ease:'power3'})}));
  $('#hero').addEventListener('mousemove',e=>{const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;items.forEach(it=>{it.x(nx*it.d*30);it.y(ny*it.d*30)})})}
/* посыпка падает в герое */
const spr=$('#spr');
for(let i=0;i<(fine?26:12);i++){const s=document.createElement('i');s.style.background=SC[i%6];s.style.left=gsap.utils.random(0,100)+'%';spr.append(s);
  gsap.fromTo(s,{y:-40,rotate:gsap.utils.random(0,360)},{y:()=>innerHeight+60,rotate:`+=${gsap.utils.random(180,720)}`,duration:gsap.utils.random(7,14),ease:'none',repeat:-1,delay:gsap.utils.random(-14,0)})}

Kit.ready(()=>{
gsap.to('.hero-v',{yPercent:12,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});

/* ---------- торт собирается ---------- */
const lis=$$('#bns li'),tag=$('#bnt'),N=['Бисквит','Крем','Начинка','Покрытие','Декор'];
gsap.set('.ly1,.ly2,.ly3,.ly4',{y:-260,opacity:0});
gsap.set('#drip',{scaleY:0,transformOrigin:'50% 0%'});
gsap.set('#ber > *',{y:-240,opacity:0});
gsap.set('#cnd',{y:-200,opacity:0});
let cur=-1;
const tl=gsap.timeline({scrollTrigger:{trigger:'.bn-pin',start:'top top',end:()=>'+='+innerHeight*3,pin:true,scrub:.6,invalidateOnRefresh:true},
  onUpdate(){const t=tl.time(),k=t<1.6?0:t<2.6?1:t<3.6?2:t<5.6?3:4;if(k!==cur){cur=k;lis.forEach((l,i)=>l.classList.toggle('on',i===k));tag.textContent=N[k];gsap.fromTo(tag,{scale:.7},{scale:1,duration:.5,ease:'back.out(3)'})}}});
tl.to('.ly1',{y:0,opacity:1,duration:1,ease:'bounce.out'},0)
  .to('.ly2',{y:0,opacity:1,duration:.8,ease:'bounce.out'},1.2)
  .to('.ly3',{y:0,opacity:1,duration:.8,ease:'bounce.out'},2.2)
  .to('.ly4',{y:0,opacity:1,duration:1,ease:'bounce.out'},3.2)
  .to('#frr',{attr:{height:172},duration:1.2,ease:'power2.inOut'},4.4)
  .to('#drip',{scaleY:1,duration:.9,ease:'power2.out'},5.2)
  .to('#ber > *',{y:0,opacity:1,duration:.8,stagger:.12,ease:'bounce.out'},6)
  .to('#cnd',{y:0,opacity:1,duration:.8,ease:'bounce.out'},6.6)
  .to({},{duration:.6});
gsap.to('#flm',{scaleY:1.15,scaleX:.9,transformOrigin:'50% 100%',duration:.18,yoyo:true,repeat:-1,ease:'sine.inOut'});

/* конструктор, меню, особенности */
gsap.from('#stage',{scale:.85,rotate:-3,opacity:0,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'.cons',start:'top 80%'}});
gsap.from('.opt,.price',{y:40,opacity:0,duration:1,stagger:.08,ease:'expo.out',scrollTrigger:{trigger:'.opts',start:'top 82%'}});
gsap.from('.mi',{y:120,rotate:i=>[-6,3,-3,6][i],opacity:0,duration:1.2,stagger:.1,ease:'expo.out',scrollTrigger:{trigger:'#mn',start:'top 85%'}});
gsap.from('.feat article',{y:80,opacity:0,duration:1.1,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.feat',start:'top 85%'}});
gsap.from('.feat .ic',{scale:0,rotate:-40,duration:.9,stagger:.12,delay:.3,ease:'back.out(3)',scrollTrigger:{trigger:'.feat',start:'top 85%'}});
gsap.from('.kt-b',{scale:0,rotate:-30,duration:1,ease:'elastic.out(1,.5)',scrollTrigger:{trigger:'.kt-ph',start:'top 60%'}});

/* подпись рисуется */
const sig=$('#sig');gsap.set(sig,{strokeDasharray:900,strokeDashoffset:900});
gsap.to(sig,{strokeDashoffset:0,duration:3,ease:'power1.inOut',scrollTrigger:{trigger:'.sig',start:'top 88%'},onComplete:()=>gsap.to(sig,{fill:'#E27D97',duration:.6})});

/* заказ и подвал */
gsap.from('.od',{y:100,scale:.94,duration:1.3,ease:'expo.out',scrollTrigger:{trigger:'.od',start:'top 88%'}});
const fb=new SplitText('.ft-big',{type:'chars'});
gsap.from(fb.chars,{yPercent:110,scaleY:1.4,transformOrigin:'50% 100%',duration:1.2,stagger:.07,ease:'bounce.out',scrollTrigger:{trigger:'.ft',start:'top 90%'}});
fb.chars.forEach(c=>c.addEventListener('mouseenter',()=>gsap.fromTo(c,{scaleY:.7,scaleX:1.2},{scaleY:1,scaleX:1,transformOrigin:'50% 100%',duration:.8,ease:'elastic.out(1,.3)'})));
});
})();
