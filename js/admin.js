const $=s=>document.getElementById(s);
async function show(){
  if(!configured){$('login').hidden=false;$('le').textContent='Supabase is not configured yet.';return}
  const {data:{session}}=await db.auth.getSession();
  $('login').hidden=!!session;$('dash').hidden=!session;if(session)list();
}
$('lf').onsubmit=async e=>{e.preventDefault();$('le').textContent='';
  const {error}=await db.auth.signInWithPassword({email:$('em').value,password:$('pw').value});
  if(error)$('le').textContent='Login failed. Check your email and password.';else show()};
$('out').onclick=async()=>{await db.auth.signOut();show()};
$('flt').onchange=list;
async function list(){
  const st=$('flt').value,L=$('list');L.textContent='Loading…';
  const {data,error}=await db.from('client_feedback').select('*').eq('status',st).order('created_at',{ascending:false});
  if(error){L.textContent='Could not load. Is this account listed in the admins table?';return}
  if(!data.length){L.textContent='No '+st+' feedback.';return}
  L.innerHTML='';
  data.forEach(f=>{const c=document.createElement('div');c.className='panel';c.style.marginBottom='1rem';
    const h=document.createElement('p');h.textContent=(f.is_anonymous||!f.name?'Anonymous Client':f.name)+' · '+(f.rating?f.rating+'★':'no rating')+' · consent: '+(f.public_consent?'yes':'no')+' · '+new Date(f.created_at).toLocaleString();
    const t=document.createElement('p');t.textContent=f.feedback;t.style.margin='.6rem 0 1rem';c.append(h,t);
    [['approved','Approve','gold'],['rejected','Reject','']].forEach(([s,l,k])=>{if(s===st)return;const b=document.createElement('button');b.className='btn '+k;b.textContent=l;b.style.marginRight='.6rem';
      b.onclick=async()=>{b.disabled=true;const {error}=await db.from('client_feedback').update({status:s}).eq('id',f.id);if(error)alert('Update failed: '+error.message);else list()};c.append(b)});
    L.append(c)});
}
show();
