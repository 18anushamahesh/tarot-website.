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
// artwork
document.querySelectorAll('[data-wheel]').forEach(e=>e.innerHTML=wheelSVG());
document.querySelectorAll('[data-art]').forEach(e=>e.innerHTML=cardArt(e.dataset.art));
document.querySelectorAll('[data-cards]').forEach(b=>b.dataset.cards.split(',').forEach(k=>b.append(mk(k,'meaning'))));
const gal=$('#gal');Object.keys(CARDS).forEach(k=>gal.append(mk(k,'meaning')));
document.querySelectorAll('[data-scroll]').forEach(b=>b.onclick=()=>gal.scrollBy({left:+b.dataset.scroll*gal.clientWidth*.8,behavior:'smooth'}));
// draw a card
function deal(){const deck=$('#deck'),res=$('#result');deck.innerHTML='';deck.classList.remove('picked');res.hidden=true;
  Object.keys(CARDS).sort(()=>Math.random()-.5).slice(0,7).forEach((k,i)=>{const e=mk(k,'draw',el=>{if(deck.classList.contains('picked'))return;deck.classList.add('picked');el.classList.add('flip','chosen');
    const d=CARDS[k];$('#rn').textContent=d[0];$('#rm').textContent=d[2];$('#rr').textContent='“'+d[3]+'”';setTimeout(()=>{res.hidden=false;res.scrollIntoView({behavior:'smooth',block:'nearest'})},700)});
    e.style.setProperty('--i',i-3);deck.append(e)})}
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
