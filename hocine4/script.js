function __hocineOnReady(fn){if(document.readyState!=="loading"){fn();}else{document.addEventListener("DOMContentLoaded",fn);}}

/* ==========================================================================
   JAVASCRIPT SCRIPTS (OPTIMIZED & MERGED)
========================================================================== */
__hocineOnReady(function() {

  // 1. Calcul du pourcentage de réduction (Discount)
  var productItems = document.getElementsByClassName("product-item");
  for (var i = 0; i < productItems.length; i++) {
    var productItem = productItems[i];
    var priceBef = productItem.querySelector("div.product-info > div > span.currency-value.before > span.value");
    var priceAft = productItem.querySelector("div.product-info > div > span.currency-value.after > span.value");

    if (priceBef && priceAft) {
      var priceBefore = parseFloat(priceBef.textContent);
      var priceAfter = parseFloat(priceAft.textContent);

      if (priceBefore > priceAfter) {
        productItem.style.position = "relative";
        var discountPercentage = document.createElement("span");
        discountPercentage.setAttribute("class", "discount_pp");
        var discount = 100 - ((priceAfter * 100) / priceBefore);
        var discountRounded = Math.round(discount) + "%";
        discountPercentage.innerHTML = "-" + discountRounded;
        productItem.appendChild(discountPercentage);
      }
    }
  }

  // 2. Bouton d'ajout au panier (Animation Zoom & Shake)
  const button = document.querySelector(".product-section.add-to-cart-section > button");
  if (button) {
    setInterval(() => {
      button.classList.add("zoom-shake");
      setTimeout(() => {
        button.classList.remove("zoom-shake");
      }, 800); 
    }, 3000); 
  }

  // 3. Section des avantages personnalisés (Custom Info Box)
  let targetElement = document.querySelector(".product-section.add-to-cart-section");
  if (targetElement) {
    let infoSection = document.createElement("div");
    infoSection.classList.add("custom-info-section");
    infoSection.innerHTML = `
      <div class="custom-info-box">
        <img src="https://cdn-icons-png.flaticon.com/512/2203/2203124.png" alt="توصيل سريع">
        <p>توصيل سريع</p>
      </div>
      <div class="custom-info-box">
        <img src="https://cdn-icons-png.flaticon.com/512/1554/1554406.png" alt="الدفع عند الاستلام">
        <p>الدفع عند الاستلام</p>
      </div>
      <div class="custom-info-box">
        <img src="https://cdn-icons-png.flaticon.com/512/1161/1161388.png"" alt="تجربة شراء آمنة">
        <p>تجربة شراء آمنة</p>
      </div>
      <div class="custom-info-box">
        <img src="https://cdn-icons-png.flaticon.com/512/1077/1077012.png" alt="خدمة الزبناء">
        <p>خدمة الزبناء</p>
      </div>
    `;
    targetElement.insertAdjacentElement("afterend", infoSection);
  }

 // 4. Badge d'avis clients (Review Badge) - رقم ديناميكي ذكي لكل منتج
  var titleElement = document.querySelector(".single-title");
  var reviewCount = 981; // رقم افتراضي
  
  if (titleElement) {
    var titleText = titleElement.textContent || titleElement.innerText;
    var charSum = 0;
    // هاد العملية كتحسب الحروف ديال سمية المنتج باش تخرج رقم خاص بهاد المنتج فقط
    for (var j = 0; j < titleText.length; j++) {
      charSum += titleText.charCodeAt(j);
    }
    // غيعطيك ديما رقم عشوائي كيتراوح بين 150 و 950، وكيبقى ثابت لنفس المنتج
    reviewCount = (charSum % 800) + 150;
  }

  var reviewBadge = document.createElement("div");
  reviewBadge.className = "review-badge";
  reviewBadge.innerHTML = `
    <div class="review-stars">★★★★★</div>
    <div class="review-text">أكثر من ` + reviewCount + ` تقييم إيجابي</div>
    <div class="review-images">
      <img src="https://randomuser.me/api/portraits/men/22.jpg" alt="User 1">
      <img src="https://randomuser.me/api/portraits/women/29.jpg" alt="User 2">
      <img src="https://randomuser.me/api/portraits/men/41.jpg" alt="User 3">
      <img src="https://randomuser.me/api/portraits/women/33.jpg" alt="User 4">
      <img src="https://randomuser.me/api/portraits/men/52.jpg" alt="User 5">
    </div>
  `;
  
  if (titleElement) {
    titleElement.parentNode.insertBefore(reviewBadge, titleElement);
  }
  // 6. Nettoyage des icônes du panier en double
  var cartIcons = document.querySelectorAll("i.fa-shopping-cart");
  cartIcons.forEach(function(icon) {
    icon.remove();
  });

  // 7. Suppression du filigrane "Made with YouCan"
  const spans = document.querySelectorAll("span");
  spans.forEach(span => {
    if (span.textContent.includes("Made with") && span.textContent.includes("YouCan")) {
      span.style.display = "none";
    }
  });
});


/* ==========================================================================
   🔥 قتل تدخل Slick في الهاتف الحقيقي (Capturing Phase + jQuery Off)
========================================================================== */
(function() {
  function killSlickTouchOnMobile() {
    if (window.innerWidth > 768) return;

    // 1. إذا كان YouCan خدام بـ jQuery، كنمسحو ليه أحداث اللمس من الجدور
    if (window.jQuery) {
      window.jQuery('.products-slider, .products-slider .slick-list, .products-slider .slick-track').off('touchstart touchmove touchend touchcancel');
    }

    // 2. السر الكبير: استعمال "true" (Capture Phase) باش نقطعو اللمس قبل ما يوصل لـ Slick
    var sliders = document.querySelectorAll('.products-slider');
    sliders.forEach(function(slider) {
      if (slider.dataset.touchFixed) return;
      slider.dataset.touchFixed = "true";

      ['touchstart', 'touchmove', 'touchend'].forEach(function(eventType) {
        slider.addEventListener(eventType, function(e) {
          e.stopPropagation(); // كيمنع اللمسة تنزل عند Slick Slider نهائياً
        }, { capture: true, passive: true });
      });
    });
  }

  // كنطبقوه مع التحميل وكل ثانية لمدة 4 ثواني باش نضمنو بلي غلبنا الكود ديال YouCan
  document.addEventListener("DOMContentLoaded", killSlickTouchOnMobile);
  window.addEventListener("load", killSlickTouchOnMobile);
  setTimeout(killSlickTouchOnMobile, 1000);
  setTimeout(killSlickTouchOnMobile, 2500);
})();


/* Adaptive image animations for product descriptions */
(function () {
  'use strict';

  var CONFIG = {
    root: '.product-section.description-section .single-description',
    interval: 2500,     
    iconMaxWidth: 96    
  };

  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function toArray(list) { return Array.prototype.slice.call(list); }
  function isBlank(el) { return el.textContent.replace(/[\s\u00a0\u200b]/g, '') === ''; }
  function isIcon(img) {
    if (img.classList.contains('fr-dii')) return true;
    var w = parseFloat(img.style.width) || parseFloat(img.getAttribute('width')) || 0;
    return w > 0 && w <= CONFIG.iconMaxWidth;
  }
  function eligible(img) { return !img.hasAttribute('data-pd') && !isIcon(img); }

  /* 
     هنا تعدل التوقيت ديال السكرول!
     rootMargin: '0px 0px -15% 0px' 
     كيعني أن التصويرة خاصها تفوت 15% من التحت دالشاشة عاد تبان وتبدا الحركة مرة وحدة
  */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var el = entry.target;
        if (entry.isIntersecting) {
          el.classList.add('pd-in', 'pd-live');
        } else {
          el.classList.remove('pd-live');
        }
        if (el._pdVisible) el._pdVisible(entry.isIntersecting);
      });
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0.15 });
  }

  function track(el) {
    if (io) io.observe(el);
    else el.classList.add('pd-in', 'pd-live');
  }

  function frameFor(img) {
    var unit = img;
    var parent = img.parentNode;
    if (parent && parent.tagName === 'A' && parent.children.length === 1 && isBlank(parent)) unit = parent;
    var frame = document.createElement('span');
    frame.className = 'pd-frame';
    unit.parentNode.insertBefore(frame, unit);
    frame.appendChild(unit);
    img.setAttribute('data-pd', '1');
    return frame;
  }

  function classify(rows) {
    if (rows.length < 2) return 'row';
    if (rows.every(function (c) { return c === 1; })) return 'column';
    return rows.every(function (c) { return c === rows[0]; }) ? 'grid' : 'mixed';
  }

  function pickMode(n, layout) {
    if (n === 2) return 'slider';
    if (n === 3) return 'spotlight';
    if (n === 4 && layout === 'row') return 'wave';
    if (layout === 'grid') return 'mosaic';
    return 'cascade';
  }

  function place(frame, k, col, cols, row, rowCount, layout) {
    var dx, dy;
    if (layout === 'column') {
      dx = k % 2 ? 1 : -1;
      dy = 1;
    } else {
      dx = cols < 2 ? 0 : (col < (cols - 1) / 2 ? -1 : (col > (cols - 1) / 2 ? 1 : 0));
      dy = rowCount < 2 ? 1 : (row < (rowCount - 1) / 2 ? -1 : (row > (rowCount - 1) / 2 ? 1 : 0));
    }
    frame.style.setProperty('--i', k);
    frame.style.setProperty('--dx', dx);
    frame.style.setProperty('--dy', dy);
    frame.style.setProperty('--ox', dx < 0 ? '100%' : (dx > 0 ? '0%' : '50%'));
    frame.style.setProperty('--oy', dy < 0 ? '100%' : (dy > 0 ? '0%' : '50%'));
  }

  function buildGallery(source, imgs, rows, kind) {
    var n = imgs.length;
    var layout = classify(rows);
    var mode = pickMode(n, layout);

    var gallery = document.createElement('div');
    gallery.className = 'pd-gallery';
    gallery.setAttribute('data-pd-mode', mode);
    gallery.setAttribute('data-pd-count', n);
    gallery.setAttribute('data-pd-layout', layout);
    gallery.style.setProperty('--pd-n', n);

    var frames = imgs.map(frameFor);
    var stage;

    if (kind === 'table') {
      stage = source;
      source.parentNode.insertBefore(gallery, source);
      gallery.appendChild(source);
    } else {
      stage = document.createElement('div');
      source.parentNode.insertBefore(gallery, source);
      gallery.appendChild(stage);
      frames.forEach(function (f) { stage.appendChild(f); });
      source.parentNode.removeChild(source);
    }
    stage.classList.add('pd-stage');

    var k = 0;
    rows.forEach(function (count, r) {
      for (var c = 0; c < count; c++, k++) place(frames[k], k, c, count, r, rows.length, layout);
    });

    if (mode === 'slider') buildSlider(gallery, stage, frames);
    track(gallery);
    if (mode === 'cascade') frames.forEach(track);
  }

  function buildSlider(gallery, stage, frames) {
    var idx = 0;
    var timer = null;
    var inView = !io;
    var hover = false;
    var touchX = null;

    var dots = document.createElement('div');
    dots.className = 'pd-dots';
    var buttons = frames.map(function (frame, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'pd-dot';
      b.setAttribute('aria-label', 'Image ' + (i + 1) + ' / ' + frames.length);
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
      return b;
    });
    gallery.appendChild(dots);
    gallery.style.setProperty('--pd-interval', CONFIG.interval + 'ms');
    gallery.setAttribute('role', 'group');
    gallery.setAttribute('aria-roledescription', 'carousel');

    function paint() {
      frames.forEach(function (frame, i) {
        var on = i === idx;
        frame.classList.toggle('pd-active', on);
        frame.setAttribute('aria-hidden', on ? 'false' : 'true');
        buttons[i].classList.toggle('pd-active', on);
        buttons[i].setAttribute('aria-current', on ? 'true' : 'false');
      });
    }
    function restartProgress() {
      var b = buttons[idx];
      b.classList.remove('pd-active');
      void b.offsetWidth;
      b.classList.add('pd-active');
    }
    function stop() {
      if (timer) { clearTimeout(timer); timer = null; }
    }
    function plan() {
      stop();
      var running = inView && !hover && !document.hidden;
      gallery.classList.toggle('pd-paused', !running);
      if (reduceMotion || !running) return;
      timer = setTimeout(function () { show(idx + 1); plan(); }, CONFIG.interval);
    }
    function show(i) {
      idx = (i + frames.length) % frames.length;
      paint();
    }
    function go(i) {
      show(i);
      plan();
    }

    gallery._pdVisible = function (visible) {
      inView = visible;
      if (visible) restartProgress();
      plan();
    };
    gallery.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'mouse') { hover = true; plan(); }
    });
    gallery.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') { hover = false; restartProgress(); plan(); }
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) restartProgress();
      plan();
    });
    gallery.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    gallery.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
    }, { passive: true });

    var first = frames[0].querySelector('img');
    function setRatio() {
      if (first && first.naturalWidth) stage.style.setProperty('--pd-ar', first.naturalWidth + ' / ' + first.naturalHeight);
    }
    if (first) {
      if (first.complete) setRatio();
      else first.addEventListener('load', setRatio);
    }

    show(0);
  }

  function enhance(root) {
    root.classList.add('pd-js');

    toArray(root.querySelectorAll('table')).forEach(function (table) {
      if (table.closest('.pd-gallery') || table.hasAttribute('data-pd-table')) return;
      var imgs = toArray(table.querySelectorAll('img')).filter(eligible);
      if (!imgs.length) return;
      table.setAttribute('data-pd-table', '1');
      if (imgs.length < 2 || !isBlank(table)) return;
      var rows = toArray(table.rows).map(function (tr) {
        return toArray(tr.querySelectorAll('img')).filter(eligible).length;
      }).filter(Boolean);
      buildGallery(table, imgs, rows, 'table');
    });

    toArray(root.querySelectorAll('p, h1, h2, h3, h4, h5, h6')).forEach(function (block) {
      if (block.closest('.pd-gallery') || block.closest('table')) return;
      var imgs = toArray(block.querySelectorAll('img')).filter(eligible);
      if (imgs.length < 2) return;
      var probe = block.cloneNode(true);
      toArray(probe.querySelectorAll('img')).forEach(function (img) { img.parentNode.removeChild(img); });
      if (!isBlank(probe)) return;
      buildGallery(block, imgs, imgs.map(function () { return 1; }), 'block');
    });

    toArray(root.querySelectorAll('img')).filter(eligible).forEach(function (img) {
      if (img.closest('.pd-frame')) return;
      var frame = frameFor(img);
      frame.setAttribute('data-pd-mode', 'zoom');
      track(frame);
    });
  }

  function run() {
    toArray(document.querySelectorAll(CONFIG.root)).forEach(enhance);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
  else run();
  window.addEventListener('load', run);

  if (window.MutationObserver) {
    var timer;
    new MutationObserver(function () {
      clearTimeout(timer);
      timer = setTimeout(run, 150);
    }).observe(document.documentElement, { childList: true, subtree: true });
  }
})();


(function () {
  function fixMiddleBanners() {
    var sliders = document.querySelectorAll('.slider-container');
    // كنبداو من 1 باش البانر الأول (0) يبقى بالحجم الأصلي ديالو
    for (var i = 1; i < sliders.length; i++) {
      sliders[i].classList.add('mid-banner-auto');
    }
  }
  document.addEventListener('DOMContentLoaded', fixMiddleBanners);
  window.addEventListener('load', fixMiddleBanners);
})();

function __hocineOnReady(fn){if(document.readyState!=="loading"){fn();}else{document.addEventListener("DOMContentLoaded",fn);}}

__hocineOnReady(function () {
  document.querySelectorAll(".notice-bar .fr-view").forEach(function (container) {
    if (container.closest("#notice-bar")) return;
    var p = container.querySelector("p");
    if (!p || p.dataset.marqueeReady) return;
    p.dataset.marqueeReady = "1";

    var gap = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
    var original = p.innerHTML;
    var repeated = "";
    for (var i = 0; i < 10; i++) repeated += original + gap;
    p.innerHTML = repeated;

    p.style.willChange = "transform";
    p.style.animation = "yc-marquee-scroll 10s linear infinite";
  });
});
