// Original SVG tarot illustrations (drawn in code) + card data
const G='#d4af37',I='#f6efdc',P='#5b3f93',B='#6f9bd6';
const c=(x,y,r,f=G,s='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="1.5"/>`;
const R=(x,y,w,h,f=G)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const L=(a,b,x,y,w=1.5,s=G)=>`<line x1="${a}" y1="${b}" x2="${x}" y2="${y}" stroke="${s}" stroke-width="${w}"/>`;
const pa=(d,f='none',s=G,w=1.5)=>`<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
const st=(x,y,r,n=5,k=.42,f=G)=>{let p='';for(let i=0;i<n*2;i++){const a=Math.PI*i/n-Math.PI/2,q=i%2?r*k:r;p+=`${(x+q*Math.cos(a)).toFixed(1)},${(y+q*Math.sin(a)).toFixed(1)} `}return `<polygon points="${p}" fill="${f}"/>`};
const sun=(x,y,r)=>[...Array(12)].map((_,i)=>{const a=i*Math.PI/6,C=Math.cos(a),S=Math.sin(a);return L(x+r*1.2*C,y+r*1.2*S,x+r*1.8*C,y+r*1.8*S)}).join('')+c(x,y,r);
const moon=(x,y,r)=>c(x,y,r)+c(x+r*.5,y-r*.1,r*.85,'#101f50');
const fig=(x,y,s=1,f=P,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${c(0,-34,8,I)}${pa('M-7 -26H7L19 30H-19Z',f,G,1)}${L(-14,-8,14,-8,3,f)}</g>`;
const mt=y=>pa(`M18 ${y}L60 ${y-60}L100 ${y-20}L140 ${y-80}L182 ${y}V284H18Z`,'#1b2a63','none');
const wv=y=>pa(`M24 ${y}q19 -9 38 0t38 0t38 0t38 0`,'none',B,2);
const pil=(x,f='#1b2a63')=>R(x,60,16,200,f)+R(x-4,56,24,6)+R(x-4,258,24,6);
const ring=(x,y)=>c(x-13,y,13,'none')+c(x+13,y,13,'none');
const rep=(a,f)=>a.map(f).join('');
const SC={
Fool:()=>sun(140,80,15)+mt(284)+fig(100,205,1.2,'#d4af37')+c(60,214,7,I),
Magician:()=>ring(100,78)+fig(100,175,1.3,'#8b2c3f')+L(112,150,140,105,3)+R(45,232,110,10)+c(62,224,6)+st(88,222,7,4)+R(110,218,12,10)+c(138,224,6),
Priestess:()=>pil(38,'#0a0f24')+pil(146,'#e8e0c8')+moon(100,78,17)+pa('M54 60Q100 100 146 60','none')+fig(100,195,1.4,'#2a4a9a')+wv(268),
Empress:()=>rep([0,1,2,3,4,5,6,7,8,9,10,11],i=>st(100+30*Math.cos(i*.5236),128+30*Math.sin(i*.5236),4))+fig(100,190,1.4,'#c06a8a')+rep([30,52,148,170],x=>L(x,284,x,232,2)+c(x,228,5))+c(150,80,10,'none')+L(150,90,150,110)+L(142,100,158,100),
Emperor:()=>mt(284)+R(62,110,76,140,'#3a2a6a')+fig(100,190,1.4,'#a8322d')+L(132,140,132,240,3)+c(132,136,6),
Lovers:()=>sun(100,66,13)+pa('M62 108Q100 64 138 108','none',G,3)+fig(64,210,1.1,B)+fig(136,210,1.1,'#c06a8a')+mt(284),
Chariot:()=>R(52,112,96,10,'#3a4a9a')+rep([66,88,110,132],x=>st(x,104,5))+R(58,122,84,100,'#2a3a7a')+fig(100,180,1,G)+c(72,244,17,'none')+c(128,244,17,'none')+c(62,266,9,I)+c(138,266,9,'#000'),
Strength:()=>ring(100,70)+fig(78,195,1.3,'#e8e0c8')+c(138,232,22,'#d4a02a')+c(138,206,11,'#d4a02a')+mt(284),
Hermit:()=>mt(284)+fig(95,195,1.4,'#7a8aa8')+L(128,150,128,200,2)+c(128,208,10,'#f6e7b0')+st(128,208,8,6,.5)+L(66,120,66,250,3),
Wheel:()=>c(100,160,64,'none')+c(100,160,18)+rep([0,1,2,3,4,5,6,7],i=>L(100,160,100+64*Math.cos(i*.785),160+64*Math.sin(i*.785)))+rep([[40,70],[160,70],[40,250],[160,250]],p=>st(p[0],p[1],9)),
Justice:()=>pil(36)+pil(148)+fig(100,195,1.4,'#b02a37')+L(100,64,100,170,3)+L(56,112,144,112)+pa('M48 112Q58 138 68 112Z',G)+pa('M132 112Q142 138 152 112Z',G),
Hanged:()=>R(40,58,120,12,'#5a3a1a')+R(40,58,12,210,'#5a3a1a')+R(148,58,12,210,'#5a3a1a')+L(100,70,100,112,2)+fig(100,150,1.1,'#2a4a9a',180)+c(100,176,17,'none'),
Death:()=>c(100,140,28,I)+c(90,136,6,'#000')+c(110,136,6,'#000')+R(92,152,16,10,'#000')+L(70,100,130,230,3,I)+R(46,210,18,74,'#1b2a63')+R(136,210,18,74,'#1b2a63')+sun(100,262,14),
Temperance:()=>pa('M82 150Q36 120 46 84 70 108 90 140Z',P)+pa('M118 150Q164 120 154 84 130 108 110 140Z',P)+fig(100,172,1.4,'#e8e0c8')+R(50,200,14,18)+R(136,200,14,18)+pa('M64 204Q100 178 136 204','none',B,2)+sun(100,64,11)+mt(284),
Devil:()=>`<g transform="rotate(180 100 76)">${st(100,76,18)}</g>`+pa('M88 140L78 116L94 130Z',G)+pa('M112 140L122 116L106 130Z',G)+c(100,152,16,'#7a2a3a')+R(86,166,28,50,'#7a2a3a')+R(66,216,68,18,'#222a55')+fig(58,258,.7)+fig(142,258,.7),
Tower:()=>R(80,110,40,150,'#6a6a8a')+R(72,92,56,20)+pa('M152 40L118 112L142 108L110 176','none','#f6e7b0',4)+c(66,120,5,'#e0602a')+c(140,70,4,'#e0602a')+fig(50,210,.6)+fig(150,225,.6,P,160)+mt(284),
Star:()=>st(100,84,30,8,.45)+rep([[48,60],[152,56],[40,120],[160,126],[70,140],[130,140]],p=>st(p[0],p[1],6))+fig(100,205,1.2,'#e8e0c8')+wv(262)+wv(274),
Moon:()=>moon(100,92,34)+R(36,160,24,74,'#2a3a7a')+R(140,160,24,74,'#2a3a7a')+pa('M100 284Q84 250 100 220T100 170','none',G,3)+c(70,252,7,I)+c(132,252,7,I)+wv(276),
Sun:()=>sun(100,88,30)+rep([36,164],x=>c(x,170,11,'#f0c040')+L(x,181,x,262,2))+R(18,236,164,48,'#8a5a3a')+fig(100,212,1.1,G),
Judgement:()=>pa('M82 92Q36 60 40 30 70 52 88 84Z',I)+pa('M118 92Q164 60 160 30 130 52 112 84Z',I)+fig(100,100,.9,'#e8e0c8')+pa('M104 96L152 82L152 110Z')+rep([[54,244],[100,250],[146,244]],p=>fig(p[0],p[1],.6,I)+R(p[0]-20,p[1]+4,40,12,'#3a4a7a')),
World:()=>`<ellipse cx="100" cy="160" rx="58" ry="92" fill="none" stroke="#4a9a5a" stroke-width="9"/><ellipse cx="100" cy="160" rx="66" ry="100" fill="none" stroke="${G}"/>`+fig(100,175,1.3,'#c06a8a')+c(38,64,9,I)+st(162,64,10)+c(38,258,9,'#7a8aa8')+st(162,258,10,5,.42,I)
};
const CARDS={
Fool:['The Fool','0','New beginnings, trust and a leap of faith.','Begin before you feel fully ready.'],
Magician:['The Magician','I','Skill, focus and turning ideas into action.','You already hold more tools than you think.'],
Priestess:['The High Priestess','II','Intuition, inner knowing and quiet reflection.','Listen closely to what you already sense.'],
Empress:['The Empress','III','Nurturing, abundance, creativity and comfort.','Care for yourself as you would for others.'],
Emperor:['The Emperor','IV','Structure, stability and steady leadership.','Clear boundaries create a solid foundation.'],
Lovers:['The Lovers','VI','Connection, values and meaningful choices.','Choose in line with what you value most.'],
Chariot:['The Chariot','VII','Determination, drive and willpower.','Steady focus helps you move forward.'],
Strength:['Strength','VIII','Courage, patience and gentle inner strength.','Calm persistence is its own kind of power.'],
Hermit:['The Hermit','IX','Solitude, soul-searching and inner guidance.','Stepping back can light the next step.'],
Wheel:['Wheel of Fortune','X','Cycles, change and turning points.','Seasons shift; this moment is not forever.'],
Justice:['Justice','XI','Fairness, truth and accountability.','Honest reflection brings clarity.'],
Hanged:['The Hanged Man','XII','Pause, surrender and seeing from a new angle.','A different perspective may change everything.'],
Death:['Death','XIII','Endings, transformation and renewal.','Letting go makes room for something new.'],
Temperance:['Temperance','XIV','Balance, moderation and healing harmony.','Patience brings things into balance.'],
Devil:['The Devil','XV','Attachments, habits and what holds us back.','Awareness is the first step to freedom.'],
Tower:['The Tower','XVI','Sudden change and the shaking of old foundations.','What falls away can make way for truth.'],
Star:['The Star','XVII','Hope, healing and renewed faith.','Gentle hope is a guiding light.'],
Moon:['The Moon','XVIII','Dreams, uncertainty and the subconscious.','Move gently when things feel unclear.'],
Sun:['The Sun','XIX','Joy, vitality and positivity.','Let yourself enjoy what is going well.'],
Judgement:['Judgement','XX','Reflection, awakening and a fresh calling.','Reflect, forgive and step into what is next.'],
World:['The World','XXI','Completion, wholeness and achievement.','Celebrate how far you have come.']
};
const FR='<rect x="3" y="3" width="194" height="334" rx="10" fill="#0a1330" stroke="#d4af37" stroke-width="3"/><rect x="11" y="11" width="178" height="318" fill="none" stroke="#d4af37" stroke-width=".8"/>';
function cardArt(k){const [n,r]=CARDS[k];return `<svg viewBox="0 0 200 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${n} tarot card">${FR}<rect x="18" y="34" width="164" height="250" fill="#101f50" stroke="#d4af37" stroke-width=".8"/>${rep([[30,50],[170,60],[26,150],[174,170],[40,270],[160,272],[100,46]],p=>st(p[0],p[1],3,4))}<svg x="18" y="34" width="164" height="250" viewBox="18 34 164 250" overflow="hidden">${SC[k]()}</svg><text x="100" y="25" text-anchor="middle" font-family="Cinzel,serif" font-size="13" fill="#d4af37">${r}</text><text x="100" y="308" text-anchor="middle" font-family="Cinzel,serif" font-size="13" font-weight="700" fill="#d4af37">${n.toUpperCase()}</text><path d="M60 318H140" stroke="#d4af37" stroke-width=".8"/></svg>`}
function backArt(){return `<svg viewBox="0 0 200 340" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${FR}<rect x="20" y="22" width="160" height="296" fill="#0e1a45" stroke="#d4af37" stroke-width=".8"/>${c(100,170,66,'none')}${c(100,170,46,'none')}${sun(100,170,16)}${rep([[34,40],[166,40],[34,300],[166,300]],p=>st(p[0],p[1],10,4))}${rep([0,1,2,3,4,5,6,7],i=>st(100+66*Math.cos(i*.785),170+66*Math.sin(i*.785),5))}</svg>`}
function wheelSVG(){const g='♈♉♊♋♌♍♎♏♐♑♒♓';return `<svg viewBox="0 0 200 200" fill="none" stroke="#d4af37" stroke-width=".6" aria-hidden="true"><circle cx="100" cy="100" r="98"/><circle cx="100" cy="100" r="74"/><circle cx="100" cy="100" r="46"/>${rep([...Array(12).keys()],i=>L(100+74*Math.cos(i*.5236),100+74*Math.sin(i*.5236),100+98*Math.cos(i*.5236),100+98*Math.sin(i*.5236),.6)+`<text x="${100+86*Math.cos(i*.5236+.26)}" y="${103+86*Math.sin(i*.5236+.26)}" font-size="9" text-anchor="middle" fill="#d4af37" stroke="none">${g[i]}\uFE0E</text>`)}</svg>`}
// face-up card that flips to its meaning, or (draw mode) face-down card that flips to art
function mk(k,mode,cb){const [n,,m,]=CARDS[k],d=CARDS[k];const e=document.createElement('div');e.className='card';e.tabIndex=0;e.setAttribute('role','button');e.setAttribute('aria-label',mode==='draw'?'Face-down tarot card. Select to reveal.':n+' tarot card. Select to flip.');
 e.innerHTML=`<div class="in"><div class="face">${mode==='draw'?backArt():cardArt(k)}</div>`+(mode==='draw'?`<div class="face b">${cardArt(k)}</div>`:`<div class="face b mean"><h4>${n}</h4><em>${d[1]}</em><p>${d[2]}</p></div>`)+'</div>';
 const go=()=>cb?cb(e):e.classList.toggle('flip');e.onclick=go;e.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go()}};return e}
