(function(){
  var root=document.documentElement;
  function setMob(open){
    document.body.classList.toggle('mob-open',open);
    root.style.overflow=open?'hidden':'';
    var b=document.querySelector('[data-mob-open]'); if(b) {b.setAttribute('aria-expanded',open?'true':'false');b.setAttribute('aria-label',open?'Close menu':'Open menu');}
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

/* Mobile navigation focus; menu visibility and click handlers remain site-owned. */
(function () {
  function wireMenuFocus() {
    var trigger = document.querySelector("[data-mob-open]");
    var drawer = document.querySelector("#mobdrawer");
    var close = document.querySelector("button[data-mob-close]");
    if (!trigger || !drawer || !close || !trigger.hasAttribute('data-menu-2a')) return;
    var on = false;
    function apply() {
      var open = trigger.getAttribute('aria-expanded') === 'true';
      drawer.inert = !open;
      if (open !== on) {
        if (open) close.focus({preventScroll:true});
        else if (trigger.getClientRects().length) trigger.focus({preventScroll:true});
        on = open;
      }
    }
    apply();
    new MutationObserver(apply).observe(trigger, {attributes:true,attributeFilter:['aria-expanded']});
    document.addEventListener('keydown', function (event) {
      if (!on || event.key !== 'Tab') return;
      var links = Array.from(drawer.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')).filter(function (node) {
        return node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden';
      });
      if (!links.length) return;
      var first = links[0], last = links[links.length-1], active = document.activeElement;
      if (event.shiftKey && (active === first || !drawer.contains(active))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (active === last || !drawer.contains(active))) { event.preventDefault(); first.focus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireMenuFocus);
  else wireMenuFocus();
})();
