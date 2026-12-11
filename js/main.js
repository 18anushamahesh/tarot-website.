const $=s=>document.querySelector(s);
(()=>{const c=$('#stars'),x=c.getContext('2d');let S=[];const r=()=>{c.width=innerWidth;c.height=innerHeight;S=Array.from({length:Math.min(140,innerWidth/8)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,r:Math.random()*1.3+.2,p:Math.random()*6}))};r();addEventListener('resize',r);
const d=t=>{x.clearRect(0,0,c.width,c.height);S.forEach(s=>{x.globalAlpha=.35+.65*Math.abs(Math.sin(t/1500+s.p));x.fillStyle='#f6e7b0';x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill();s.y-=.03;if(s.y<0)s.y=c.height});if(!matchMedia('(prefers-reduced-motion:reduce)').matches)requestAnimationFrame(d)};requestAnimationFrame(d)})();
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>$('#menu').classList.remove('open')));
document.querySelectorAll('[data-book]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();$('#modal').classList.add('open')}));
$('#modal').onclick=e=>{if(e.target.id==='modal'||e.target.classList.contains('x'))$('#modal').classList.remove('open')};
addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').classList.remove('open')});
document.querySelectorAll('[data-wa]').forEach(a=>a.href=WA[a.dataset.wa]);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
// cards: hero (flip to meaning) and draw-a-card
const img=(d)=>`<img src="${d[4]}" alt="${d[0]} tarot card" loading="lazy">`;
document.querySelectorAll('[data-cards]').forEach(box=>box.dataset.cards.split(',').forEach(k=>{const d=CARDS[k],e=document.createElement('div');e.className='card';e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',d[0]+'. Select to see its meaning.');
  e.innerHTML=`<div class="in"><div class="face">${img(d)}</div><div class="face b mean"><em>${d[1]}</em><h4>${d[0]}</h4><p>${d[2]}</p></div></div>`;
  const go=()=>e.classList.toggle('flip');e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}};box.append(e)}));
const BACK='<svg viewBox="0 0 200 340" aria-hidden="true"><rect x="3" y="3" width="194" height="334" rx="10" fill="#0a1330" stroke="#d4af37" stroke-width="3"/><rect x="14" y="14" width="172" height="312" fill="#0e1a45" stroke="#d4af37" stroke-width=".8"/><circle cx="100" cy="170" r="64" fill="none" stroke="#d4af37"/><circle cx="100" cy="170" r="44" fill="none" stroke="#d4af37" stroke-width=".8"/>'+[...Array(16).keys()].map(i=>{const a=i*Math.PI/8,C=Math.cos(a),S=Math.sin(a);return `<line x1="${100+22*C}" y1="${170+22*S}" x2="${100+(i%2?40:52)*C}" y2="${170+(i%2?40:52)*S}" stroke="#d4af37"/>`}).join('')+'<circle cx="100" cy="170" r="16" fill="#d4af37"/></svg>';
function deal(){const deck=$('#deck'),res=$('#result');deck.innerHTML='';deck.classList.remove('picked');res.hidden=true;
  Object.keys(CARDS).sort(()=>Math.random()-.5).slice(0,3).forEach((k,i)=>{const d=CARDS[k],e=document.createElement('div');e.className='card';e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label','Face-down tarot card. Select to reveal.');e.style.setProperty('--i',i-1);
    e.innerHTML=`<div class="in"><div class="face">${BACK}</div><div class="face b">${img(d)}</div></div>`;
    const go=()=>{if(deck.classList.contains('picked'))return;deck.classList.add('picked');e.classList.add('flip','chosen');$('#rn').textContent=d[0];$('#rm').textContent=d[2];$('#rr').textContent='“'+d[3]+'”';setTimeout(()=>{res.hidden=false;res.scrollIntoView({behavior:'smooth',block:'nearest'})},700)};
    e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}};deck.append(e)})}
$('#again').onclick=deal;deal();
// testimonial preview (latest 3 approved)
const box=$('#tgrid'),EMPTY='Your experience matters. Be the first to share your tarot reading experience.';
const empty=t=>{box.innerHTML='';const d=document.createElement('p');d.className='empty';d.textContent=t;box.append(d)};
async function load(){
  if(!configured)return empty(EMPTY);
  const {data,error}=await db.from('client_feedback').select('id,name,is_anonymous,feedback,rating,created_at').eq('status','approved').eq('public_consent',true).order('created_at',{ascending:false}).limit(3);
  if(error){console.error(error);return empty('Experiences could not be loaded right now.')}
  if(!data.length)return empty(EMPTY);
  box.innerHTML='';
  data.forEach(f=>{const c=document.createElement('div');c.className='panel tcard';
    if(f.rating){const s=document.createElement('div');s.className='stars';s.textContent='★'.repeat(f.rating)+'☆'.repeat(5-f.rating);c.append(s)}
    const p=document.createElement('p');p.textContent='“'+f.feedback+'”';c.append(p);
    const n=document.createElement('cite');n.textContent=(f.is_anonymous||!f.name)?'Anonymous Client':f.name;c.append(n);box.append(c)});
}
load();
