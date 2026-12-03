/* Fills card.html from config.js (cardPage). Don't edit: change config.js instead. */
(function(){
  var C=(window.BDAY_CONFIG&&window.BDAY_CONFIG.cardPage)||{};
  var $=function(s){return document.querySelector(s)};
  var esc=function(t){var d=document.createElement('div');d.textContent=t==null?'':t;return d.innerHTML};
  window.CARD_LINES=C.lines&&C.lines.length?C.lines:[];
  window.CARD_HEART=C.heartPopup||'You are my everything! ✨';
  var n=(window.BDAY_CONFIG&&window.BDAY_CONFIG.name)||'';
  $('.main-title').innerHTML=esc(C.frontTitle||'Happy Birthday').replace(/ /,' <br> ')+' <br> <span class="highlight">'+esc(C.frontName||n)+'</span>';
  $('.wish-title').textContent=C.insideTitle||'Happy Birthday!';
  var fp=$('.img-frame');if(fp&&C.frontPhoto)fp.style.backgroundImage="url('"+C.frontPhoto+"')";
  $('.polaroid-caption').textContent=C.frontPhotoCaption||'';
  $('#sign-off').textContent=C.signOff||'';
  $('#signature').textContent=C.signName||'';
  var box=$('#typing-container');
  window.CARD_LINES.forEach(function(t,i){var p=document.createElement('p');p.className='typing-line';p.id='line-'+(i+1);box.appendChild(p)});
  var au=$('#bg-music');
  if(C.music){au.src=C.music}else{var mb=$('.audio-player');if(mb)mb.style.display='none'}
  $('.mem-title').textContent=C.memoriesTitle||'Our Memories';
  $('.mem-sub').textContent=C.memoriesSub||'';
  var g=$('.mem-grid'),rots=[-2.5,2,-1.5,3,-2,2.5,-3,1.5];
  (C.memories||[]).slice(0,8).forEach(function(m,i){
    var f=document.createElement('figure');f.className='mem-photo';f.style.setProperty('--r',rots[i%8]+'deg');
    f.innerHTML='<img src="'+esc(m.src)+'" alt="Memory '+(i+1)+'" loading="lazy">'+(m.caption?'<figcaption>'+esc(m.caption)+'</figcaption>':'');
    g.appendChild(f);
  });
  var q=$('#quotes'),dots=q.querySelector('.quote-dots');
  (C.quotes||[]).forEach(function(t,i){var b=document.createElement('blockquote');b.className='quote'+(i?'':' active');b.textContent='\u201c'+t+'\u201d';q.insertBefore(b,dots)});
  $('.mem-end').textContent=C.endLine||'';
  $('.mem-replay').textContent=C.replayText||'';
  var cr=$('.mem-credit');if(cr)cr.textContent=C.credit||'';
})();
