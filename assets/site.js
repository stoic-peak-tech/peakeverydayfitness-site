var yr=document.getElementById('yr');
if(yr){yr.textContent=new Date().getFullYear();}
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
  els.forEach(function(el,i){el.style.transitionDelay=((i%3)*80)+'ms';io.observe(el);});
}else{els.forEach(function(el){el.classList.add('in');});}
var f=document.getElementById('f'),s=document.getElementById('status');
if(f&&s){f.addEventListener('submit',function(e){
  e.preventDefault();
  s.textContent='Sending...';
  fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}})
    .then(function(r){ if(r.ok){f.reset();s.textContent='Thanks! Your message was sent.';} else {s.textContent='Something went wrong. Please try again.';} })
    .catch(function(){s.textContent='Something went wrong. Please try again.';});
});}
