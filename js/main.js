(function(){
  var root=document.documentElement;
  function setLang(l){root.setAttribute('data-lang',l);root.lang=l==='en'?'en':'pt-MZ';
    document.querySelectorAll('[data-set-lang]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.setLang===l?'true':'false')});
    document.title=l==='en'?'CleanDays — clean days, with someone beside you':'CleanDays — dias limpos, com alguém a teu lado';
    try{localStorage.setItem('cleandays-lang',l)}catch(e){}}
  function setTheme(t){root.setAttribute('data-theme',t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'#0f0e17':'#f7f6fc';try{localStorage.setItem('cleandays-theme',t)}catch(e){}}
  document.querySelectorAll('[data-set-lang]').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.setLang)})});
  var tb=document.getElementById('theme-btn');if(tb)tb.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark')});
  setLang(root.getAttribute('data-lang')||'pt');
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
