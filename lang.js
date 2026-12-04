/* ============================================================
   Quasar lang.js — Top bar language switcher
   auth.js ke BAAD load karo.
   ============================================================ */
(function () {
  "use strict";

  var KEY = "quasar_lang";

  var LANGS = [
    { id: "hinglish", flag: "\uD83D\uDCAC", label: "Hinglish" },
    { id: "english",  flag: "\uD83C\uDF10", label: "English"  },
    { id: "hindi",    flag: "\uD83D\uDCDC", label: "Hindi"    }
  ];

  var current = localStorage.getItem(KEY) || "hinglish";

  var CSS = `
  .ql-wrap{position:relative;font-family:system-ui,-apple-system,sans-serif}
  .ql-btn{display:flex;align-items:center;gap:7px;padding:8px 13px;border-radius:50px;
    cursor:pointer;font-size:13px;font-weight:600;color:#fff;white-space:nowrap;
    background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);
    -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);
    transition:.2s;user-select:none}
  .ql-btn:hover{background:rgba(124,92,255,.2);border-color:rgba(124,92,255,.6)}
  .ql-btn .ar{font-size:8px;opacity:.55;transition:.25s}
  .ql-wrap.open .ql-btn .ar{transform:rotate(180deg)}
  .ql-menu{position:absolute;top:calc(100% + 8px);right:0;min-width:160px;z-index:120;
    background:rgba(14,15,22,.97);border:1px solid rgba(255,255,255,.14);
    border-radius:14px;padding:6px;
    box-shadow:0 18px 44px rgba(0,0,0,.6);
    opacity:0;visibility:hidden;transform:translateY(-8px) scale(.97);
    transition:.22s cubic-bezier(.2,.8,.2,1)}
  .ql-wrap.open .ql-menu{opacity:1;visibility:visible;transform:translateY(0) scale(1)}
  .ql-opt{display:flex;align-items:center;gap:9px;padding:9px 11px;border-radius:9px;
    cursor:pointer;font-size:13.5px;color:#e6e6ee;transition:.15s}
  .ql-opt:hover{background:rgba(124,92,255,.22)}
  .ql-opt.on{background:rgba(124,92,255,.28);color:#fff;font-weight:600}
  .ql-opt .ck{margin-left:auto;font-size:11px;color:#4ade80;opacity:0}
  .ql-opt.on .ck{opacity:1}
  @media(max-width:520px){.ql-btn .lbl{display:none}}
  `;

  function mount() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    var wrap = document.createElement("div");
    wrap.className = "ql-wrap";

    var cur = LANGS.filter(function (l) { return l.id === current; })[0] || LANGS[0];

    function btnHTML(l) {
      return '<span>' + l.flag + '</span>' +
             '<span class="lbl">' + l.label + '</span>' +
             '<span class="ar">&#9660;</span>';
    }

    wrap.innerHTML =
      '<div class="ql-btn">' + btnHTML(cur) + '</div>' +
      '<div class="ql-menu">' +
        LANGS.map(function (l) {
          return '<div class="ql-opt' + (l.id === current ? ' on' : '') +
                 '" data-id="' + l.id + '">' +
                 '<span>' + l.flag + '</span>' +
                 '<span>' + l.label + '</span>' +
                 '<span class="ck">&#10003;</span></div>';
        }).join("") +
      '</div>';

    /* ---------- Placement ---------- */
    var navLinks = document.querySelector(".nav-links");

    if (navLinks) {
      /* index.html jaisa navbar hai — usme daal do */
      wrap.style.marginRight = "6px";
      navLinks.insertBefore(wrap, navLinks.firstChild);
    } else {
      /* dashboard/activity/account — fixed top-right */
      wrap.style.position = "fixed";
      wrap.style.top = "22px";
      wrap.style.zIndex = "95";
      wrap.style.right = document.querySelector(".qnav-burger") ? "86px" : "20px";
      document.body.appendChild(wrap);
    }

    /* ---------- Open / close ---------- */
    var btn = wrap.querySelector(".ql-btn");

    btn.onclick = function (e) {
      e.stopPropagation();
      wrap.classList.toggle("open");
    };

    document.addEventListener("click", function () {
      wrap.classList.remove("open");
    });

    /* ---------- Select ---------- */
    wrap.querySelectorAll(".ql-opt").forEach(function (opt) {
      opt.onclick = function (e) {
        e.stopPropagation();

        current = opt.dataset.id;
        localStorage.setItem(KEY, current);

        var lang = LANGS.filter(function (l) { return l.id === current; })[0];
        btn.innerHTML = btnHTML(lang);

        wrap.querySelectorAll(".ql-opt").forEach(function (o) {
          o.classList.toggle("on", o.dataset.id === current);
        });

        wrap.classList.remove("open");

        /* TODO: backend save jab endpoint ready ho —
           fetch(API + "/settings/language", {
             method: "PUT",
             headers: {
               "Content-Type": "application/json",
               "Authorization": "Bearer " + localStorage.getItem("quasar_token")
             },
             body: JSON.stringify({ language: current })
           });
        */
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount);
  } else {
    mount();
  }
})();
