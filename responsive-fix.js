(function(){
 function init(){document.querySelectorAll('.farm-mobile-menu').forEach(function(m){
  var b=m.querySelector('.farm-menu-button');if(!b)return;
  function close(){m.classList.remove('is-open');b.setAttribute('aria-expanded','false');}
  b.addEventListener('click',function(){var open=m.classList.toggle('is-open');b.setAttribute('aria-expanded',String(open));});
  document.addEventListener('click',function(e){if(!m.contains(e.target)||e.target.closest('a'))close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('is-open')){close();b.focus();}});
  var mq=window.matchMedia('(max-width:900px)');if(mq.addEventListener)mq.addEventListener('change',close);else if(mq.addListener)mq.addListener(close);
 });}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
