/* Central loader - youcan-designs
   Zid client jdid: zid ster wahed f CLIENTS b domain dyal store -> design (hocine1..hocine4),
   men be3d purge: https://purge.jsdelivr.net/gh/james1937castro-rgb/youcan-designs@main/loader.js */
/* Anti-inspect: kay7bes right-click w ikhtisarat dyal inspect, w kaytle3 message b English ila tfteh DevTools. */
(function () {
  var MSG = "<div style='font:20px sans-serif;text-align:center;padding:20vh 20px'>This page is not available.</div>";
  var blocked = false;
  function block() {
    if (blocked) return;
    blocked = true;
    try { document.body.innerHTML = MSG; } catch (e) {}
  }
  document.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  document.addEventListener("keydown", function (e) {
    var k = (e.key || "").toUpperCase();
    var ctrl = e.ctrlKey || e.metaKey;
    if (
      e.key === "F12" ||
      (ctrl && e.shiftKey && ["I", "J", "C", "K"].indexOf(k) > -1) ||
      (ctrl && k === "U") ||
      (ctrl && k === "S") ||
      (e.metaKey && e.altKey && ["I", "J", "C", "U"].indexOf(k) > -1)
    ) {
      e.preventDefault();
      block();
    }
  });
  /* DevTools detection ghi f PC: f hatif (touch) ma kaynach, bach ma tbanch risala ghalta l clients. */
  var isTouch = ("ontouchstart" in window) || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  if (!isTouch) {
    var hits = 0;
    setInterval(function () {
      var threshold = 160;
      var widthDiff = window.outerWidth - window.innerWidth;
      var heightDiff = window.outerHeight - window.innerHeight;
      if (widthDiff > threshold || heightDiff > threshold) { block(); return; }
      var start = Date.now();
      debugger;
      if (Date.now() - start > 250) { hits++; if (hits >= 3) { block(); } }
      else { hits = 0; }
    }, 1000);
  }
})();
(function () {
  var CLIENTS = {
    // "example.com": "hocine1",
    "zahwastore.youcan.store": "hocine1",
    "zaidishoop.youcan.store": "hocine2",
    "kartistore.youcan.store": "hocine3",
    "taghaossa.youcan.store": "hocine4",
    "daaykalestore.youcan.store": "hocine4",
    "nbeauty1.youcan.store": "hocine4", 
    "zerodix1.youcan.store": "hocine3",

  };
  var host = (window.location.hostname || "").toLowerCase();
  var design = CLIENTS[host] || CLIENTS[host.replace(/^www\./, "")] || CLIENTS["www." + host];
  if (!design) return;
  var base = "https://cdn.jsdelivr.net/gh/james1937castro-rgb/youcan-designs@main/" + design + "/";
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = base + "style.css?v=20261202b";
  try { link.blocking = "render"; } catch (e) {}
  var ctrl = document.getElementById("custom-colors-controller");
  if (ctrl && ctrl.parentNode) { ctrl.parentNode.insertBefore(link, ctrl); }
  else { (document.head || document.documentElement).appendChild(link); }
  window.__hocineOk = design;
  var script = document.createElement("script");
  script.src = base + "script.js?v=20261202b";
  script.async = true;
  (document.head || document.documentElement).appendChild(script);

  /* Safety net categories (hocine4): ila block dyal categories ma khdamch (cache 9dim, timing), kan3awdo init hna. */
  if (design === "hocine4") {
    var CHEVRON_LEFT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
    var CHEVRON_RIGHT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
    function catInit() {
      var slider = document.querySelector('.categories-style-1');
      if (!slider || slider.dataset.sliderReady) return;
      slider.dataset.sliderReady = '1';
      slider.classList.add('category-slider');
      var wrapper = document.createElement('div');
      wrapper.className = 'categories-wrapper';
      slider.parentNode.insertBefore(wrapper, slider);
      wrapper.appendChild(slider);
      function makeArrow(side, label, icon) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'cat-arrow ' + side;
        b.setAttribute('aria-label', label);
        b.innerHTML = icon;
        wrapper.appendChild(b);
        return b;
      }
      var btnLeft = makeArrow('left', 'Scroll left', CHEVRON_LEFT);
      var btnRight = makeArrow('right', 'Scroll right', CHEVRON_RIGHT);
      function pageSize() {
        var v = parseFloat(getComputedStyle(wrapper).getPropertyValue('--cat-page'));
        return v > 0 ? Math.floor(v) : 1;
      }
      function step() {
        var item = slider.querySelector('.category-item');
        if (!item) return 0;
        var gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
        return (item.offsetWidth + gap) * pageSize();
      }
      function update() {
        var count = slider.querySelectorAll('.category-item').length;
        wrapper.classList.toggle('is-static', count <= pageSize());
        var max = slider.scrollWidth - slider.clientWidth;
        var sl = slider.scrollLeft;
        var rtl = getComputedStyle(slider).direction === 'rtl';
        var canLeft, canRight;
        if (rtl) { canRight = sl < -2; canLeft = sl > -max + 2; }
        else { canLeft = sl > 2; canRight = sl < max - 2; }
        btnLeft.disabled = !canLeft;
        btnRight.disabled = !canRight;
        wrapper.classList.toggle('has-overflow', max > 4);
      }
      btnLeft.addEventListener('click', function () { slider.scrollBy({ left: -step(), behavior: 'smooth' }); });
      btnRight.addEventListener('click', function () { slider.scrollBy({ left: step(), behavior: 'smooth' }); });
      var raf;
      slider.addEventListener('scroll', function () { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); }, { passive: true });
      window.addEventListener('resize', update);
      window.addEventListener('load', update);
      update();
    }
    function catCheck() {
      var s = document.querySelector('.categories-style-1');
      if (s && !s.classList.contains('category-slider')) catInit();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(catCheck, 1200); });
    else setTimeout(catCheck, 1200);
    window.addEventListener('load', function () { setTimeout(catCheck, 800); });
    setTimeout(catCheck, 4000);
  }
})();
