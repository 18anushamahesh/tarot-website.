const $=s=>document.querySelector(s);
$('#burger').onclick=()=>$('#menu').classList.toggle('open');
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>$('#menu').classList.remove('open')));
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.1});document.querySelectorAll('.rv').forEach(e=>io.observe(e));
// WhatsApp: India + USA numbers (pre-filled message from js/supabase.js)
const MSG=(typeof WA_MSG!=='undefined')?WA_MSG:encodeURIComponent('Hello Anusha! I am interested in booking a tarot reading session. Could you please share the available timings and details?'),wa=n=>`https://wa.me/${n}?text=${MSG}`,WL={in:wa('919663376333'),us:wa('15854153851')};
document.querySelectorAll('[data-wa]').forEach(a=>a.href=WL[a.dataset.wa]);
const md=$('#modal');$('#bookbtn').onclick=()=>{md.classList.add('open');md.querySelector('a').focus()};md.onclick=e=>{if(e.target===md||e.target.classList.contains('x'))md.classList.remove('open')};
// deck (grid order of the supplied card sheets is irrelevant; 22 Major + 56 Minor = 78)
const NAMES="The Fool|The Magician|The High Priestess|The Empress|The Emperor|The Hierophant|The Lovers|The Chariot|Strength|The Hermit|Wheel of Fortune|Justice|The Hanged Man|Death|Temperance|The Devil|The Tower|The Star|The Moon|The Sun|Judgement|The World".split('|');
['Wands','Cups','Swords','Pentacles'].forEach(s=>['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King'].forEach(r=>NAMES.push(`${r} of ${s}`)));
const KEY={'The Fool':'New beginnings, trust and a leap of faith','The Magician':'Skill, focus and turning ideas into action','The High Priestess':'Intuition, inner knowing and quiet reflection','The Empress':'Nurturing, abundance and creativity','The Emperor':'Structure, stability and steady leadership','The Hierophant':'Tradition, guidance and shared values','The Lovers':'Connection, values and meaningful choices','The Chariot':'Determination, drive and willpower','Strength':'Courage, patience and gentle inner strength','The Hermit':'Solitude, soul-searching and inner guidance','Wheel of Fortune':'Cycles, change and turning points','Justice':'Fairness, truth and accountability','The Hanged Man':'Pause, surrender and a new perspective','Death':'Endings, transformation and renewal','Temperance':'Balance, moderation and healing harmony','The Devil':'Attachments, habits and what holds us back','The Tower':'Sudden change and the shaking of old foundations','The Star':'Hope, healing and renewed faith','The Moon':'Dreams, uncertainty and the subconscious','The Sun':'Joy, vitality and positivity','Judgement':'Reflection, awakening and a fresh calling','The World':'Completion, wholeness and achievement'};
const SUIT={Wands:'Energy, passion and action',Cups:'Emotions, relationships and intuition',Swords:'Thoughts, truth and decisions',Pentacles:'Work, money and the material world'};
const keyOf=n=>KEY[n]||('A card of the Minor Arcana: '+SUIT[n.split(' of ')[1]].toLowerCase());
const slug=n=>n.toLowerCase().replace(/ /g,'-'),src=n=>`assets/cards/${slug(n)}.jpg`;
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 172"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a2a63"/><stop offset="1" stop-color="#1c1640"/></linearGradient></defs><rect width="100" height="172" rx="6" fill="url(#g)"/><rect x="5" y="5" width="90" height="162" rx="3" fill="none" stroke="#e9cf86" stroke-width="1.5"/><rect x="9" y="9" width="82" height="154" fill="none" stroke="#e9cf86" stroke-width=".5"/><circle cx="50" cy="86" r="26" fill="none" stroke="#e9cf86"/><circle cx="50" cy="86" r="17" fill="none" stroke="#e9cf86" stroke-width=".6"/>${[...Array(16).keys()].map(i=>{const a=i*Math.PI/8,C=Math.cos(a),S=Math.sin(a);return `<line x1="${50+19*C}" y1="${86+19*S}" x2="${50+(i%2?24:33)*C}" y2="${86+(i%2?24:33)*S}" stroke="#e9cf86" stroke-width=".8"/>`}).join('')}<circle cx="50" cy="86" r="8" fill="#e9cf86"/><path d="M50 18a9 9 0 1 0 6 15 7 7 0 1 1-6-15z" fill="#e9cf86"/><path d="M50 154a9 9 0 1 1 6-15 7 7 0 1 0-6 15z" fill="#e9cf86"/></svg>`;
document.documentElement.style.setProperty('--back',`url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
const ST={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}}};
// shuffled mapping: slot -> card (new each visit)
let order=JSON.parse(ST.get('order')||'null');if(!order||order.length!==78){order=NAMES.map((_,i)=>i).sort(()=>Math.random()-.5);ST.set('order',JSON.stringify(order))}
const fan=$('#fan');
function cardEl(s,css){const b=document.createElement('button');b.className='mc';b.type='button';b.dataset.slot=s;b.setAttribute('aria-label',`Face-down tarot card ${s+1} of 78. Select to draw.`);if(css)b.style.cssText=css;b.onclick=()=>pick(s);return b}
function layout(){const W=fan.clientWidth||900;fan.innerHTML='';fan.classList.remove('grid');fan.style.height='';
  if(W<640){fan.classList.add('grid');for(let s=0;s<78;s++)fan.append(cardEl(s));mark();return}
  const k=Math.min(1,W/1000),cw=Math.round(40*k),ch=Math.round(cw*1.72),Rs=[260,340,420,500].map(r=>r*k),cn=[12,16,22,28],sp=70,P=Rs[3]+24;let n=0;
  Rs.forEach((R,ri)=>{for(let i=0;i<cn[ri];i++,n++){const a=-sp+2*sp*i/(cn[ri]-1);fan.append(cardEl(n,`top:${P}px;width:${cw}px;height:${ch}px;margin-left:${-cw/2}px;--a:${a}deg;--R:${R}px;animation-delay:${(n%13)*.4}s`))}});
  fan.style.height=(P-Rs[0]*Math.cos(sp*Math.PI/180)+ch+16)+'px';mark()}
function mark(){const d=JSON.parse(ST.get('drawn')||'null');if(!d)return;fan.classList.add('done');const b=fan.querySelector(`[data-slot="${d.slot}"]`);if(b){b.classList.add('drawn');b.setAttribute('aria-label','Your drawn card. Select to view it again.')}
  const nm=NAMES[order[d.slot]];$('#drawmsg').innerHTML=`You drew <b>${nm}</b>. <button type="button" id="again">View your card</button>`;$('#again').onclick=()=>show(order[d.slot])}
function pick(s){const d=JSON.parse(ST.get('drawn')||'null');if(d)return show(order[d.slot]);ST.set('drawn',JSON.stringify({slot:s}));mark();show(order[s])}
const rv=$('#reveal'),big=$('#big');
function show(i){const n=NAMES[i];$('#rimg').src=src(n);$('#rimg').alt=n+' tarot card';$('#rname').textContent=n;$('#rkey').textContent=keyOf(n);big.classList.remove('flip');rv.classList.add('open');setTimeout(()=>big.classList.add('flip'),650);$('#rclose').focus()}
const close=()=>rv.classList.remove('open');$('#rclose').onclick=close;rv.onclick=e=>{if(e.target===rv||e.target.classList.contains('stage'))close()};addEventListener('keydown',e=>{if(e.key==='Escape'){close();md.classList.remove('open')}});
// half-moon introduction
const cres=$('#cres'),CR=['The Fool','The Magician','The High Priestess','The Star','The Moon','The Sun','The Empress','Wheel of Fortune','The World'];
function moon(){cres.querySelectorAll('.cc').forEach(e=>e.remove());const W=cres.clientWidth||900,k=Math.min(1,Math.max(.5,W/900)),cw=Math.round(96*k),ch=Math.round(cw*1.76),R=Math.round(330*k),P=R+26,sp=76;
  CR.forEach((n,i)=>{const e=document.createElement('div'),a=-sp+2*sp*i/(CR.length-1);e.className='cc';e.style.cssText=`top:${P}px;width:${cw}px;height:${ch}px;margin-left:${-cw/2}px;--a:${a}deg;--R:${R}px`;e.innerHTML=`<img src="${src(n)}" alt="${n} tarot card" loading="lazy">`;cres.append(e)});
  $('#nm').style.top=(P+26)+'px';cres.style.height=(P+(W<600?190:230))+'px'}
let t;const all=()=>{layout();moon()};all();addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(all,200)});
// testimonials: latest 3 approved
const box=$('#tgrid'),EMPTY='Your experience matters. Be the first to share your tarot reading experience.';
const empty=t=>{box.innerHTML='';const d=document.createElement('p');d.className='empty';d.textContent=t;box.append(d)};
(async()=>{
  if(!configured)return empty(EMPTY);
  const {data,error}=await db.from('client_feedback').select('id,name,is_anonymous,feedback,rating,created_at').eq('status','approved').eq('public_consent',true).order('created_at',{ascending:false}).limit(3);
  if(error){console.error(error);return empty('Experiences could not be loaded right now.')}
  if(!data.length)return empty(EMPTY);
  box.innerHTML='';
  data.forEach(f=>{const c=document.createElement('div');c.className='panel tcard';
    if(f.rating){const s=document.createElement('div');s.className='stars';s.textContent='★'.repeat(f.rating)+'☆'.repeat(5-f.rating);c.append(s)}
    const p=document.createElement('p');p.textContent=f.feedback;c.append(p);
    const n=document.createElement('cite');n.textContent=(f.is_anonymous||!f.name)?'Anonymous Client':f.name;c.append(n);box.append(c)});
})();
