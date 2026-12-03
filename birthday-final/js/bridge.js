/* Bridge: "Open your card" on the birthday show -> opens card.html */
(function(){
  function go(){
    if(go.done)return;go.done=true;
    var v=document.createElement('div');
    v.style.cssText='position:fixed;inset:0;background:#fff0f3;z-index:99999;opacity:0;transition:opacity .9s ease';
    document.body.appendChild(v);
    requestAnimationFrame(function(){v.style.opacity='1'});
    setTimeout(function(){location.href='card.html'},950);
  }
  document.addEventListener('click',function(e){
    var el=e.target.closest&&e.target.closest('[data-action="open-card"]');
    if(!el)return;
    e.preventDefault();e.stopImmediatePropagation();go();
  },true);
  document.addEventListener('keydown',function(e){
    if((e.key==='Enter'||e.key===' ')&&document.activeElement&&document.activeElement.getAttribute&&document.activeElement.getAttribute('data-action')==='open-card'){
      e.preventDefault();e.stopImmediatePropagation();go();
    }
  },true);
})();
