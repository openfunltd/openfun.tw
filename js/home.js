/* 各領域產品：分頁切換 */
(function(){
  function select(tab, focus){
    var list = tab.closest('.pt-tabs');
    list.querySelectorAll('.pt-tab').forEach(function(x){
      var on = x === tab;
      x.classList.toggle('is-active', on);
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  document.addEventListener('click', function(e){
    var tab = e.target.closest('.pt-tab');
    if (tab) select(tab, false);
  });
  document.addEventListener('keydown', function(e){
    var tab = e.target.closest && e.target.closest('.pt-tab');
    if (!tab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;
    var tabs = Array.prototype.slice.call(tab.closest('.pt-tabs').querySelectorAll('.pt-tab'));
    var i = tabs.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : -1);
    select(tabs[(i + tabs.length) % tabs.length], true);
    e.preventDefault();
  });
})();

/* 導覽列：捲動到哪一區，對應的項目就變色 */
(function(){
  // 區塊 → 導覽項目（沒列到的區塊，例如第一屏、合作流程，就不標）
  var MAP = {dataplatform:'#dataplatform', services:'#services', products:'#products',
             keymoments:'#about', about:'#about', partners:'#about', contact:'#contact'};
  function update(){
    var line = window.innerHeight * 0.35, current = null;
    document.querySelectorAll('section[id]').forEach(function(s){
      if (s.getBoundingClientRect().top <= line) current = s.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact';
    var target = current && MAP[current];
    document.querySelectorAll('.site-header .menu > a[href^="#"]').forEach(function(a){
      var on = a.getAttribute('href') === target;
      a.classList.toggle('is-current', on);
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  document.addEventListener('DOMContentLoaded', function(){ setTimeout(update, 0); });
})();
