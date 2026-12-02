/* Central loader - youcan-designs
   Zid client jdid: zid ster wahed f CLIENTS b domain dyal store -> design (hocine1..hocine4),
   men be3d purge: https://purge.jsdelivr.net/gh/james1937castro-rgb/youcan-designs@main/loader.js */
(function () {
  var CLIENTS = {
    // "example.com": "hocine1",
    // "www.example.com": "hocine1",
    // "example.myyoucanshop.com": "hocine2"
  };
  var host = (window.location.hostname || "").toLowerCase();
  var design = CLIENTS[host] || CLIENTS[host.replace(/^www\./, "")] || CLIENTS["www." + host];
  if (!design) return;
  var base = "https://cdn.jsdelivr.net/gh/james1937castro-rgb/youcan-designs@main/" + design + "/";
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = base + "style.css";
  try { link.blocking = "render"; } catch (e) {}
  var ctrl = document.getElementById("custom-colors-controller");
  if (ctrl && ctrl.parentNode) { ctrl.parentNode.insertBefore(link, ctrl); }
  else { (document.head || document.documentElement).appendChild(link); }
  var script = document.createElement("script");
  script.src = base + "script.js";
  script.async = true;
  (document.head || document.documentElement).appendChild(script);
})();
