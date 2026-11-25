(function(){
  var root=document.documentElement;
  function setMob(open){
    document.body.classList.toggle('mob-open',open);
    root.style.overflow=open?'hidden':'';
    var b=document.querySelector('[data-mob-open]'); if(b) b.setAttribute('aria-expanded',open?'true':'false');
  }
  document.addEventListener('click',function(e){
    var t=e.target;
    if(t.closest('[data-mob-open]')){setMob(true);return;}
    if(t.closest('[data-mob-close]')){setMob(false);return;}
    var link=t.closest('.mob-drawer a'); if(link){setMob(false);return;}
    var q=t.closest('.faq-q');
    if(q){
      var item=q.parentNode, a=item.querySelector('.faq-a'), open=item.classList.toggle('open');
      q.setAttribute('aria-expanded',open?'true':'false');
      a.style.maxHeight=open?a.scrollHeight+'px':'0px';
    }
  });
  document.addEventListener('keydown',function(e){if(e.key==='Escape')setMob(false);});
  window.addEventListener('resize',function(){if(window.innerWidth>768)setMob(false);});
})();
