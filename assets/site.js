(function(){
  document.documentElement.classList.add('js');
  // Einblenden beim Scrollen
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.12, rootMargin:'0px 0px -40px 0px'}) : null;
  document.querySelectorAll('[data-reveal]').forEach(function(el){ io ? io.observe(el) : el.classList.add('in'); });

  // "Jetzt geöffnet" anhand data-hours='{"1":[["07:00","18:00"]],...}' (0 = Sonntag)
  var b = document.body, h = b.getAttribute('data-hours');
  if (h) {
    try {
      var hours = JSON.parse(h), now = new Date(), d = now.getDay(), m = now.getHours()*60+now.getMinutes();
      var toM = function(t){ var p=t.split(':'); return +p[0]*60 + +p[1]; };
      var open = (hours[d]||[]).some(function(r){ return m>=toM(r[0]) && m<toM(r[1]); });
      document.querySelectorAll('[data-open-status]').forEach(function(el){
        el.textContent = open ? 'Jetzt geöffnet' : 'Gerade geschlossen';
        el.classList.add(open ? 'is-open' : 'is-closed');
      });
      document.querySelectorAll('[data-day="'+d+'"]').forEach(function(el){ el.classList.add('today'); });
    } catch(e){}
  }

  // Karte erst nach Klick laden
  document.querySelectorAll('[data-map]').forEach(function(box){
    var btn = box.querySelector('button');
    if (!btn) return;
    btn.addEventListener('click', function(){
      box.innerHTML = '<iframe title="Karte" loading="lazy" referrerpolicy="no-referrer-when-downgrade" style="width:100%;height:100%;border:0" src="https://maps.google.com/maps?q='+encodeURIComponent(box.getAttribute('data-map'))+'&z=15&output=embed"></iframe>';
    });
  });

  // Mobiles Menü
  var t = document.querySelector('[data-menu-toggle]'), n = document.querySelector('[data-menu]');
  if (t && n) t.addEventListener('click', function(){
    var o = n.classList.toggle('open'); t.setAttribute('aria-expanded', o);
  });
})();
