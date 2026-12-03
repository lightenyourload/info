/* Contact form: posts to a Google Form (owned by lightenyourloadau@gmail.com).
   Topic values must match the Google Form's dropdown options exactly, or Google drops the whole response. */
(function(){
  var T0=Date.now(); // bots submit within moments of the page loading; people take longer
  var ACTION='https://docs.google.com/forms/d/e/1FAIpQLSc62L-eJz_WYo3Hjdrul6oKolV1cfQCeg6OuZTDF8OAneDuog/formResponse';
  var F={name:'entry.2005620554',email:'entry.1045781291',topic:'entry.2014341846',message:'entry.839337160'};
  var form=document.getElementById('contact-form'); if(!form) return;
  var st=document.getElementById('c-status');
  var q=new URLSearchParams(location.search);
  var tp=q.get('topic');
  if(tp==='produce'||tp==='general'){form.topic.value=tp==='general'?'General':'Ask us to look into a produce item';
    var item=(q.get('item')||'').slice(0,80);
    if(item) form.message.value='Could you look into: '+item+'\n\n';}
  form.addEventListener('submit',function(e){
    e.preventDefault(); st.className='cmsg'; st.textContent='';
    var email=form.email.value.trim(), msg=form.message.value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){st.className='cmsg err';st.textContent='Please add an email address so we can reply.';form.email.focus();return}
    if(!msg){st.className='cmsg err';st.textContent='Please add a message.';form.message.focus();return}
    if(((msg.match(/https?:\/\/|www\./gi))||[]).length>3){st.className='cmsg err';st.textContent='Please include no more than three links.';form.message.focus();return}
    var bot=!!form.website.value||Date.now()-T0<3000;
    var b=new URLSearchParams();
    if(form.name.value.trim())b.append(F.name,form.name.value.trim());
    b.append(F.email,email); b.append(F.topic,form.topic.value); b.append(F.message,msg);
    var btn=form.querySelector('button'); btn.disabled=true; btn.textContent='Sending…';
    (bot?Promise.resolve():fetch(ACTION,{method:'POST',mode:'no-cors',body:b})).then(function(){
      document.getElementById('contact-form-wrap').innerHTML='<div class="cthanks" role="status"><h2>Thanks, message sent.</h2><p>We’ll reply to '+email.replace(/[<>&"]/g,'')+' as soon as we can.</p></div>';
      if(window.gtag) try{gtag('event','contact_submit',{topic:form.topic.value})}catch(_){}
    }).catch(function(){btn.disabled=false;btn.textContent='Send message';st.className='cmsg err';st.textContent='That didn’t send. Please try again, or email us directly below.'});
  });
  var cp=document.getElementById('c-copy');
  if(cp) cp.addEventListener('click',function(){var a=document.getElementById('c-addr').textContent;
    (navigator.clipboard?navigator.clipboard.writeText(a):Promise.reject()).then(function(){cp.textContent='Copied!';setTimeout(function(){cp.textContent='Copy'},2000)},function(){var r=document.createRange();r.selectNodeContents(document.getElementById('c-addr'));var s=getSelection();s.removeAllRanges();s.addRange(r)})});
})();
