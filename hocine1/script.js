function __hocineOnReady(fn){if(document.readyState!=="loading"){fn();}else{document.addEventListener("DOMContentLoaded",fn);}}

/* Notice bar marquee + hide YouCan credits */
__hocineOnReady(function () {
  document.querySelectorAll(".notice-bar .fr-view").forEach(function (container) {
    var p = container.querySelector("p");
    if (!p) return;

    container.style.overflow = "hidden";
    p.style.display = "inline-block";
    p.style.whiteSpace = "nowrap";
    p.style.willChange = "transform";

    var gap = "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;";
    var original = p.innerHTML;
    var repeated = "";
    for (var i = 0; i < 10; i++) repeated += original + gap;
    p.innerHTML = repeated;

    if (!document.getElementById("marquee-style")) {
      var style = document.createElement("style");
      style.id = "marquee-style";
      style.textContent = "@keyframes infinite-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-10%); } }";
      document.head.appendChild(style);
    }
    p.style.animation = "infinite-scroll 10s linear infinite";
  });

  document.querySelectorAll('a[href="https://youcan.shop/"]').forEach(function (link) {
    var wrap = link.closest('div[style*="font-size: 15px"]');
    if (wrap) wrap.style.display = "none";
  });

  document.querySelectorAll("span").forEach(function (span) {
    if (span.textContent.includes("Made with") && span.textContent.includes("YouCan")) {
      span.style.display = "none";
    }
  });
});


/* Remember the header color that YouCan sets in the dashboard.
   It is only used when the color control panel at the top is removed. */
(function () {
  function captureHeaderColor() {
    document.querySelectorAll(".main-bar").forEach(function (bar) {
      var bg = bar.style.backgroundColor;
      if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") {
        bar.style.setProperty("--hdr-dashboard", bg);
      }
    });
  }
  document.addEventListener("DOMContentLoaded", captureHeaderColor);
  window.addEventListener("load", captureHeaderColor);
})();


/* section spacing (homepage) */
(function () {
  var BLOCKS = [
    ".slider-container",
    ".products-slider",
    ".products-grid",
    "[class*='categories-style-']",
    ".list-unstyled.is-grid.grid-3",
    ".reviews-section"
  ].join(",");

  /* ---- section spacing ---- */
  function sectionRoot(block, all) {
    var node = block;
    while (node.parentElement && node.parentElement !== document.body) {
      var parent = node.parentElement;
      if (parent.querySelector(".footer, .main-bar, .header-container, .notice-bar")) break;
      var inside = 0;
      for (var i = 0; i < all.length; i++) if (parent.contains(all[i])) inside++;
      if (inside > 1) break;
      node = parent;
    }
    return node;
  }

  function tagSections() {
    document.querySelectorAll(".sx-section").forEach(function (el) {
      el.classList.remove("sx-section", "sx-first", "sx-last");
    });

    var found = Array.prototype.slice.call(document.querySelectorAll(BLOCKS))
      .filter(function (el) { return !el.closest(".footer, .main-bar, .side-navigation, .single-product"); });

    /* keep only the outermost block when one contains another */
    var blocks = found.filter(function (el) {
      return !found.some(function (other) { return other !== el && other.contains(el); });
    });
    if (!blocks.length) return;

    var roots = [];
    blocks.forEach(function (b) {
      var root = sectionRoot(b, blocks);
      if (roots.indexOf(root) === -1) roots.push(root);
    });
    roots.sort(function (a, b) {
      return a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
    roots.forEach(function (r) { r.classList.add("sx-section"); });
    roots[0].classList.add("sx-first");
    roots[roots.length - 1].classList.add("sx-last");
  }

  function run() {
    try { tagSections(); } catch (e) {}
  }

  var timer;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(run, 120);
  }

  document.addEventListener("DOMContentLoaded", run);
  window.addEventListener("load", run);
  setTimeout(run, 800);
  setTimeout(run, 2200);

  /* Slick clones slides and themes lazy-load blocks, so watch for new nodes */
  if (window.MutationObserver) {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  }
})();


/* Mobile: stop Slick from hijacking touch so the native swipe works */
(function () {
  function killSlickTouchOnMobile() {
    if (window.innerWidth > 768) return;

    if (window.jQuery) {
      window.jQuery(".products-slider, .products-slider .slick-list, .products-slider .slick-track")
        .off("touchstart touchmove touchend touchcancel");
    }

    document.querySelectorAll(".products-slider").forEach(function (slider) {
      if (slider.dataset.touchFixed) return;
      slider.dataset.touchFixed = "true";
      ["touchstart", "touchmove", "touchend"].forEach(function (type) {
        slider.addEventListener(type, function (e) { e.stopPropagation(); }, { capture: true, passive: true });
      });
    });
  }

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
  var CONFIG = {
    cardSelector: ".products-slider .product-item"
  };

  /* Fonction bach tjib taman */
  function toNumber(text) {
    if (!text) return NaN;
    text = text
      .replace(/[\u0660-\u0669]/g, function (d) { return d.charCodeAt(0) - 0x0660; })
      .replace(/[\u06F0-\u06F9]/g, function (d) { return d.charCodeAt(0) - 0x06F0; })
      .replace(/\u066B/g, ".").replace(/\u066C/g, ",");
    var m = text.match(/\d[\d.,\s\u00A0\u202F]*/);
    if (!m) return NaN;
    var n = m[0].replace(/[\s\u00A0\u202F]/g, "").replace(/[.,]+$/, "");
    var lastDot = n.lastIndexOf("."), lastComma = n.lastIndexOf(",");
    if (lastDot > -1 && lastComma > -1) {
      var dec = lastDot > lastComma ? "." : ",";
      var thou = dec === "." ? /,/g : /\./g;
      n = n.replace(thou, "").replace(dec, ".");
    } else if (lastComma > -1 || lastDot > -1) {
      var sep = lastComma > -1 ? "," : ".";
      var parts = n.split(sep);
      var isThousands = parts.length > 2 || (parts.length === 2 && parts[1].length === 3);
      n = isThousands ? parts.join("") : parts.join(".");
    }
    return parseFloat(n);
  }

  /* Fonction bach n3rfo lougha dyal store */
  function getStoreLang() {
    var lang = (document.documentElement.getAttribute("lang") || "ar").toLowerCase();
    if (lang.indexOf("en") === 0) return "en";
    if (lang.indexOf("fr") === 0) return "fr";
    return "ar"; // Par défaut l-3arbia
  }

  function isArabicStore() {
    var dir = (document.documentElement.getAttribute("dir") || document.body.getAttribute("dir") || "").toLowerCase();
    return dir === "rtl" || getStoreLang() === "ar";
  }

  /* Fonction bach t3ti text b lougha s7i7a + icon dyal tag */
  function getLabelText(pct) {
    var lang = getStoreLang();
    // Icon dyal Tag (lblaka) li tlbti
    var tagIcon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.41l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.36-.36.59-.86.59-1.41s-.23-1.06-.59-1.41zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/></svg>';
    
    if (lang === "en") {
      return tagIcon + "<span>Sale " + pct + "%</span>";
    } else if (lang === "fr") {
      return tagIcon + "<span>Vente " + pct + "%</span>";
    } else {
      return tagIcon + "<span>خصم " + pct + "%</span>";
    }
  }

  function addBadges() {
    document.querySelectorAll(CONFIG.cardSelector).forEach(function (card) {
      if (card.querySelector(".sx-badge")) return;
      var before = card.querySelector(".product-price .currency-value.before, .product-price .before");
      var after = card.querySelector(".product-price .currency-value.after, .product-price .after, .current-price");
      if (!before || !after) return;
      
      var oldPrice = toNumber(before.textContent);
      var newPrice = toNumber(after.textContent);
      
      if (!(oldPrice > 0) || !(newPrice > 0) || oldPrice <= newPrice) return;
      
      var pct = Math.round((1 - newPrice / oldPrice) * 100);
      if (pct < 1) return;

      var badge = document.createElement("span");
      badge.className = "sx-badge" + (isArabicStore() ? " sx-badge--rtl" : "");
      
      // Kandkhlo text w l-icon 3la hsab lougha
      badge.innerHTML = getLabelText(pct); 
      
      card.appendChild(badge);
    });
  }

  function run() {
    try { addBadges(); } catch (e) {}
  }

  var timer;
  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(run, 120);
  }

  document.addEventListener("DOMContentLoaded", run);
  window.addEventListener("load", run);
  setTimeout(run, 800);
  setTimeout(run, 2200);

  if (window.MutationObserver) {
    new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
  }
})();
