const f=document.getElementById('f'),err=document.getElementById('err'),btn=document.getElementById('go');let busy=false;
const anon=document.getElementById('anon'),nm=document.getElementById('name');
anon.onchange=()=>{nm.disabled=anon.checked;if(anon.checked)nm.value=''};
f.addEventListener('submit',async e=>{e.preventDefault();if(busy)return;err.textContent='';
  const name=nm.value.trim(),text=document.getElementById('text').value.trim(),r=f.rating.value,consent=document.getElementById('consent').checked;
  if(!anon.checked&&name&&!/^[\p{L}][\p{L}\s.'-]{1,59}$/u.test(name))return err.textContent='Please enter a valid name (letters only, 2–60 characters), or leave it blank.';
  if(text.length<5)return err.textContent='Please share your experience (at least 5 characters).';
  if(text.length>2000)return err.textContent='Please keep your experience under 2000 characters.';
  if(r&&!(+r>=1&&+r<=5))return err.textContent='Rating must be between 1 and 5 stars.';
  if(!consent)return err.textContent='Please give permission to display your feedback publicly.';
  if(!configured)return err.textContent='The feedback system is not configured yet (see README).';
  busy=true;btn.disabled=true;btn.textContent='Submitting…';
  const {error}=await db.from('client_feedback').insert({name:anon.checked?null:(name||null),is_anonymous:anon.checked||!name,feedback:text,rating:r?+r:null,public_consent:true,status:'pending'});
  if(error){console.error(error);busy=false;btn.disabled=false;btn.textContent='Submit My Experience';return err.textContent='Something went wrong while saving your feedback. Please try again.'}
  f.hidden=true;document.getElementById('thanks').hidden=false;
});

