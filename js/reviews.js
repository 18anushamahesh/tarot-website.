const box=document.getElementById('tgrid');
const msg=t=>{box.innerHTML='';const p=document.createElement('p');p.className='empty';p.textContent=t;box.append(p)};
(async()=>{
  const EMPTY='Your experience matters. Be the first to share your tarot reading experience.';
  if(!configured)return msg(EMPTY);
  const {data,error}=await db.from('client_feedback').select('id,name,is_anonymous,feedback,rating,created_at').eq('status','approved').eq('public_consent',true).order('created_at',{ascending:false});
  if(error){console.error(error);return msg('Experiences could not be loaded right now. Please try again later.')}
  if(!data.length)return msg(EMPTY);
  box.innerHTML='';
  data.forEach((r,i)=>{const c=document.createElement('div');c.className='panel tcard';c.style.animationDelay=Math.min(i,10)*80+'ms';
    if(r.rating){const s=document.createElement('div');s.className='stars';s.setAttribute('aria-label',r.rating+' out of 5 stars');s.textContent='★'.repeat(r.rating)+'☆'.repeat(5-r.rating);c.append(s)}
    const p=document.createElement('p');p.textContent='“'+r.feedback+'”';c.append(p);
    const n=document.createElement('cite');n.textContent=(r.is_anonymous||!r.name)?'Anonymous Client':r.name;c.append(n);
    const d=document.createElement('small');d.textContent=new Date(r.created_at).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'});c.append(d);box.append(c)});
})();
