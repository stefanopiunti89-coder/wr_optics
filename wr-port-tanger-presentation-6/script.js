(function(){
  var bar=document.getElementById('bar');
  function prog(){var h=document.documentElement;var m=h.scrollHeight-h.clientHeight;bar.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')';}
  addEventListener('scroll',prog,{passive:true});prog();
  var links=[].slice.call(document.querySelectorAll('#nav a'));
  var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting&&map[e.target.id]){links.forEach(function(a){a.classList.remove('on');});map[e.target.id].classList.add('on');}
    });},{rootMargin:'-45% 0px -45% 0px'});
    Object.keys(map).forEach(function(id){var s=document.getElementById(id);if(s)so.observe(s);});
    var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ro.unobserve(e.target);}});},{threshold:.15});
    document.querySelectorAll('.reveal').forEach(function(el){ro.observe(el);});
  }else{document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});}
  /* contact form: apre il programma di posta. indirizzo preso dal modello Noble Cycles */
  var CONTACT_EMAIL='contact@brusselswhiterabbit.eu';
  var f=document.getElementById('cf'),msg=document.getElementById('cfMsg');
  if(f)f.addEventListener('submit',function(e){
    e.preventDefault();var ok=true,d={};
    [].forEach.call(f.elements,function(el){if(!el.name)return;d[el.name]=el.value.trim();
      var bad=!d[el.name]||(el.type==='email'&&!/^\S+@\S+\.\S+$/.test(d[el.name]));el.classList.toggle('bad',bad);if(bad)ok=false;});
    if(!ok){msg.textContent='Please fill in all fields with a valid e-mail.';return;}
    if(!CONTACT_EMAIL){msg.textContent='Thank you! (Destination e-mail not set yet.)';return;}
    location.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent('Message from '+d.name+' '+d.surname)+'&body='+encodeURIComponent(d.message+'\n\n'+d.email);
    msg.textContent='Thank you! Your e-mail app should open now.';
  });
})();
