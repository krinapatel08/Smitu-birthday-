(function(){
  // photos fade in as you scroll
  var photos=document.querySelectorAll('.mem-photo');
  var io=new IntersectionObserver(function(es){es.forEach(function(e,i){
    if(e.isIntersecting){setTimeout(function(){e.target.classList.add('in')},i*120);io.unobserve(e.target)}})},{threshold:.15});
  photos.forEach(function(p){io.observe(p)});
  // rotating quotes
  var qs=document.querySelectorAll('#quotes .quote'),dots=document.querySelector('#quotes .quote-dots'),cur=0,t;
  qs.forEach(function(_,i){var d=document.createElement('i');d.onclick=function(){show(i,true)};dots.appendChild(d)});
  function show(i,reset){
    qs[cur].classList.remove('active');dots.children[cur].classList.remove('on');
    cur=i;qs[cur].classList.add('active');dots.children[cur].classList.add('on');
    if(reset){clearInterval(t);t=setInterval(function(){show((cur+1)%qs.length)},5000)}
  }
  dots.children[0].classList.add('on');
  t=setInterval(function(){show((cur+1)%qs.length)},5000);
})();
