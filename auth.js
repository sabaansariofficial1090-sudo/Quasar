/* ============================================================
   Quasar auth.js — v4
   1) Route guards
   2) 3D burger menu (protected pages)
   3) Language switcher (burger + index.html nav)
   Har page ke <head> mein:  <script src="auth.js"></script>
   ============================================================ */
(function () {
"use strict";

var TOKEN_KEY = "quasar_token";
var NAME_KEY  = "quasar_name";
var CH_KEY    = "quasar_channel";
var LANG_KEY  = "quasar_lang";

var page  = (location.pathname.split("/").pop() || "index.html").toLowerCase();
var token = localStorage.getItem(TOKEN_KEY);

var AUTH_PAGES = ["login.html", "signup.html"];
var PROTECTED  = ["dashboard.html", "activity.html", "account.html"];

/* ---------------- Guards ---------------- */
if (token && AUTH_PAGES.indexOf(page) !== -1) {
  location.replace("dashboard.html"); return;
}
if (!token && PROTECTED.indexOf(page) !== -1) {
  location.replace("login.html"); return;
}
if (page === "activity.html" && !localStorage.getItem(CH_KEY)) {
  location.replace("dashboard.html"); return;
}

/* ---------------- Languages ---------------- */
var LANGS = [
  { id: "hinglish", flag: "\uD83D\uDCAC", label: "Hinglish" },
  { id: "english",  flag: "\uD83C\uDF10", label: "English"  },
  { id: "hindi",    flag: "\uD83D\uDCDC", label: "Hindi"    }
];

function getLang() {
  var v = localStorage.getItem(LANG_KEY);
  for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === v) return v;
  return "hinglish";
}

function setLang(id) {
  localStorage.setItem(LANG_KEY, id);
  try {
    document.dispatchEvent(new CustomEvent("quasar:lang", { detail: id }));
  } catch (e) {}
}

function langObj(id) {
  for (var i = 0; i < LANGS.length; i++) if (LANGS[i].id === id) return LANGS[i];
  return LANGS[0];
}

/* ---------------- Public API ---------------- */
window.QuasarAuth = {
  getToken:   function () { return localStorage.getItem(TOKEN_KEY); },
  getName:    function () { return localStorage.getItem(NAME_KEY) || ""; },
  isLoggedIn: function () { return !!localStorage.getItem(TOKEN_KEY); },
  getChannel: function () { return localStorage.getItem(CH_KEY) || ""; },
  hasChannel: function () { return !!localStorage.getItem(CH_KEY); },
  setChannel: function (ch) { localStorage.setItem(CH_KEY, ch); },
  logout: function () {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(NAME_KEY);
    localStorage.removeItem(CH_KEY);
    location.replace("login.html");
  }
};

window.QuasarLang = {
  get:  getLang,
  set:  setLang,
  list: function () { return LANGS.slice(); }
};
   /* ============================================================
   STYLES
   ============================================================ */
var CSS = [
/* ---- Burger ---- */
".qnav-burger{position:fixed;top:18px;right:18px;z-index:100;width:54px;height:54px;",
"  border-radius:17px;cursor:pointer;display:flex;flex-direction:column;",
"  align-items:center;justify-content:center;gap:5px;",
"  background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.03));",
"  border:1px solid rgba(255,255,255,.2);",
"  -webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);",
"  box-shadow:0 12px 34px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.3);",
"  transition:transform .28s cubic-bezier(.2,.8,.2,1),box-shadow .28s}",

".qnav-burger:hover{transform:translateY(-3px) scale(1.05);",
"  box-shadow:0 20px 46px rgba(124,92,255,.45),inset 0 1px 0 rgba(255,255,255,.35)}",

".qnav-burger:active{transform:scale(.95)}",

".qnav-burger span{display:block;width:22px;height:2px;border-radius:2px;",
"  background:linear-gradient(90deg,#fff,#c4b5fd);",
"  transition:transform .4s cubic-bezier(.68,-.55,.27,1.55),opacity .25s}",

".qnav-burger.open span:nth-child(1){transform:translateY(7px) rotate(45deg)}",
".qnav-burger.open span:nth-child(2){opacity:0;transform:scaleX(0)}",
".qnav-burger.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}",

/* ---- Overlay ---- */
".qnav-overlay{position:fixed;inset:0;z-index:90;display:flex;flex-direction:column;",
"  align-items:center;justify-content:center;gap:12px;padding:80px 18px 40px;",
"  background:radial-gradient(circle at 50% 0%,rgba(124,92,255,.26),transparent 62%),",
"    radial-gradient(circle at 85% 90%,rgba(227,79,209,.18),transparent 55%),",
"    rgba(5,6,10,.9);",
"  -webkit-backdrop-filter:blur(26px) saturate(150%);",
"  backdrop-filter:blur(26px) saturate(150%);",
"  opacity:0;visibility:hidden;overflow-y:auto;perspective:1200px;",
"  transition:opacity .35s ease,visibility .35s}",

".qnav-overlay.open{opacity:1;visibility:visible}",

".qnav-brand{font-size:12px;font-weight:700;letter-spacing:3px;text-transform:uppercase;",
"  color:rgba(255,255,255,.4);margin-bottom:8px;opacity:0;transform:translateY(-12px);",
"  transition:.45s .05s}",

".qnav-overlay.open .qnav-brand{opacity:1;transform:translateY(0)}",

/* ---- Menu items ---- */
".qnav-item{width:min(360px,86vw);display:flex;align-items:center;gap:13px;",
"  padding:14px 18px;border-radius:18px;color:#fff;text-decoration:none;",
"  font-size:15.5px;font-weight:600;",
"  background:linear-gradient(145deg,rgba(255,255,255,.11),rgba(255,255,255,.02));",
"  border:1px solid rgba(255,255,255,.14);",
"  box-shadow:0 14px 36px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.2);",
"  transform:translateY(28px) rotateX(-14deg);opacity:0;",
"  transition:transform .55s cubic-bezier(.2,.8,.2,1),opacity .4s ease,",
"    box-shadow .28s,border-color .28s}",

".qnav-overlay.open .qnav-item{transform:translateY(0) rotateX(0);opacity:1}",

".qnav-overlay.open .qnav-item:nth-of-type(1){transition-delay:.06s}",
".qnav-overlay.open .qnav-item:nth-of-type(2){transition-delay:.12s}",
".qnav-overlay.open .qnav-item:nth-of-type(3){transition-delay:.18s}",
".qnav-overlay.open .qnav-item:nth-of-type(4){transition-delay:.24s}",
".qnav-overlay.open .qnav-item:nth-of-type(5){transition-delay:.30s}",

".qnav-item:hover{transform:translateY(-4px) scale(1.03);",
"  border-color:rgba(124,92,255,.75);",
"  box-shadow:0 24px 56px rgba(124,92,255,.4),inset 0 1px 0 rgba(255,255,255,.35)}",

".qnav-item .ic{width:36px;height:36px;flex-shrink:0;border-radius:11px;",
"  display:grid;place-items:center;font-size:16px;",
"  background:linear-gradient(145deg,rgba(124,92,255,.55),rgba(227,79,209,.35));",
"  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 6px 18px rgba(124,92,255,.45)}",

".qnav-item .tx{flex:1;text-align:left}",
".qnav-item .ar{color:rgba(255,255,255,.35);font-size:15px}",

".qnav-item.danger .ic{background:linear-gradient(145deg,rgba(255,107,138,.55),rgba(255,107,138,.25));",
"  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 6px 18px rgba(255,107,138,.35)}",

".qnav-item.danger:hover{border-color:rgba(255,107,138,.7);",
"  box-shadow:0 24px 56px rgba(255,107,138,.3)}",

/* ---- Language block inside menu ---- */
".qnav-lang{width:min(360px,86vw);margin-top:4px;padding:13px 15px;border-radius:18px;",
"  background:linear-gradient(145deg,rgba(255,255,255,.08),rgba(255,255,255,.02));",
"  border:1px solid rgba(255,255,255,.12);",
"  box-shadow:inset 0 1px 0 rgba(255,255,255,.15);",
"  transform:translateY(28px) rotateX(-14deg);opacity:0;",
"  transition:transform .55s cubic-bezier(.2,.8,.2,1) .36s,opacity .4s ease .36s}",

".qnav-overlay.open .qnav-lang{transform:translateY(0) rotateX(0);opacity:1}",

".qnav-lang .cap{font-size:10.5px;letter-spacing:2px;text-transform:uppercase;",
"  color:rgba(255,255,255,.45);margin-bottom:9px;font-weight:700}",

".qnav-lang .opts{display:flex;gap:7px}",

".qnav-lang .opt{flex:1;text-align:center;padding:9px 4px;border-radius:11px;",
"  font-size:12.5px;font-weight:600;color:#c9c9d6;cursor:pointer;",
"  background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);",
"  transition:.2s;user-select:none}",

".qnav-lang .opt:hover{border-color:rgba(124,92,255,.6);color:#fff}",

".qnav-lang .opt.on{background:linear-gradient(135deg,rgba(124,92,255,.6),rgba(227,79,209,.45));",
"  border-color:rgba(124,92,255,.85);color:#fff;",
"  box-shadow:0 8px 22px rgba(124,92,255,.35)}",

/* ---- Small pill (public pages) ---- */
".qlp{position:relative;display:inline-block}",

".qlp-btn{display:flex;align-items:center;gap:6px;padding:8px 13px;border-radius:50px;",
"  cursor:pointer;font-size:13px;font-weight:600;color:#fff;white-space:nowrap;",
"  background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.16);",
"  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);",
"  transition:.2s;user-select:none}",

".qlp-btn:hover{background:rgba(124,92,255,.2);border-color:rgba(124,92,255,.6)}",

".qlp-btn .ar{font-size:8px;opacity:.55;transition:.25s}",
".qlp.open .qlp-btn .ar{transform:rotate(180deg)}",

".qlp-menu{position:absolute;top:calc(100% + 8px);right:0;min-width:155px;z-index:120;",
"  background:rgba(14,15,22,.97);border:1px solid rgba(255,255,255,.14);",
"  border-radius:14px;padding:6px;box-shadow:0 18px 44px rgba(0,0,0,.6);",
"  opacity:0;visibility:hidden;transform:translateY(-8px) scale(.97);",
"  transition:.22s cubic-bezier(.2,.8,.2,1)}",

".qlp.open .qlp-menu{opacity:1;visibility:visible;transform:translateY(0) scale(1)}",

".qlp-opt{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:9px;",
"  cursor:pointer;font-size:13.5px;color:#e6e6ee;transition:.15s}",

".qlp-opt:hover{background:rgba(124,92,255,.22)}",
".qlp-opt.on{background:rgba(124,92,255,.28);color:#fff;font-weight:600}",
".qlp-opt .ck{margin-left:auto;font-size:11px;color:#4ade80;opacity:0}",
".qlp-opt.on .ck{opacity:1}",

"body.qnav-lock{overflow:hidden}",

"@media(max-width:520px){.qlp-btn .lbl{display:none}}"
].join("");
   /* ============================================================
   MOUNT — burger menu (protected pages)
   ============================================================ */
function mountMenu() {
  var burger = document.createElement("div");
  burger.className = "qnav-burger";
  burger.setAttribute("role", "button");
  burger.setAttribute("aria-label", "Open menu");
  burger.innerHTML = "<span></span><span></span><span></span>";
  document.body.appendChild(burger);

  var overlay = document.createElement("div");
  overlay.className = "qnav-overlay";

  var html = '<div class="qnav-brand">Quasar Menu</div>';

  html += '<a class="qnav-item" href="dashboard.html">' +
          '<span class="ic">&#9889;</span>' +
          '<span class="tx">Dashboard</span>' +
          '<span class="ar">&rsaquo;</span></a>';

  if (window.QuasarAuth.hasChannel()) {
    html += '<a class="qnav-item" href="activity.html">' +
            '<span class="ic">&#128200;</span>' +
            '<span class="tx">Agent Activity</span>' +
            '<span class="ar">&rsaquo;</span></a>';
  }

  html += '<a class="qnav-item" href="account.html">' +
          '<span class="ic">&#128100;</span>' +
          '<span class="tx">Account</span>' +
          '<span class="ar">&rsaquo;</span></a>';

  html += '<a class="qnav-item" href="index.html">' +
          '<span class="ic">&#127968;</span>' +
          '<span class="tx">Home</span>' +
          '<span class="ar">&rsaquo;</span></a>';

  html += '<a class="qnav-item danger" href="#" data-logout>' +
          '<span class="ic">&#128682;</span>' +
          '<span class="tx">Log out</span>' +
          '<span class="ar">&rsaquo;</span></a>';

  html += '<div class="qnav-lang">' +
          '<div class="cap">Agent Language</div>' +
          '<div class="opts">' +
          LANGS.map(function (l) {
            return '<div class="opt' + (l.id === getLang() ? " on" : "") +
                   '" data-lang="' + l.id + '">' + l.label + '</div>';
          }).join("") +
          '</div></div>';

  overlay.innerHTML = html;
  document.body.appendChild(overlay);

  function setOpen(on) {
    burger.classList.toggle("open", on);
    overlay.classList.toggle("open", on);
    document.body.classList.toggle("qnav-lock", on);
    burger.setAttribute("aria-label", on ? "Close menu" : "Open menu");
  }

  burger.onclick = function () {
    setOpen(!overlay.classList.contains("open"));
  };

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) setOpen(false);
  });

  overlay.querySelectorAll(".qnav-lang .opt").forEach(function (opt) {
    opt.onclick = function (e) {
      e.stopPropagation();
      var id = opt.dataset.lang;
      setLang(id);
      overlay.querySelectorAll(".qnav-lang .opt").forEach(function (o) {
        o.classList.toggle("on", o.dataset.lang === id);
      });
    };
  });

  var lo = overlay.querySelector("[data-logout]");
  if (lo) {
    lo.onclick = function (e) {
      e.preventDefault();
      window.QuasarAuth.logout();
    };
  }
}

/* ============================================================
   MOUNT — small pill (public pages with .nav-links)
   ============================================================ */
function mountPill() {
  var navLinks = document.querySelector(".nav-links");
  if (!navLinks) return;

  var wrap = document.createElement("div");
  wrap.className = "qlp";

  function btnHTML(l) {
    return '<span>' + l.flag + '</span>' +
           '<span class="lbl">' + l.label + '</span>' +
           '<span class="ar">&#9660;</span>';
  }

  var cur = langObj(getLang());

  wrap.innerHTML =
    '<div class="qlp-btn">' + btnHTML(cur) + '</div>' +
    '<div class="qlp-menu">' +
      LANGS.map(function (l) {
        return '<div class="qlp-opt' + (l.id === getLang() ? " on" : "") +
               '" data-lang="' + l.id + '">' +
               '<span>' + l.flag + '</span><span>' + l.label + '</span>' +
               '<span class="ck">&#10003;</span></div>';
      }).join("") +
    '</div>';

  navLinks.insertBefore(wrap, navLinks.firstChild);

  var btn = wrap.querySelector(".qlp-btn");

  btn.onclick = function (e) {
    e.stopPropagation();
    wrap.classList.toggle("open");
  };

  document.addEventListener("click", function () {
    wrap.classList.remove("open");
  });

  wrap.querySelectorAll(".qlp-opt").forEach(function (opt) {
    opt.onclick = function (e) {
      e.stopPropagation();
      var id = opt.dataset.lang;
      setLang(id);
      btn.innerHTML = btnHTML(langObj(id));
      wrap.querySelectorAll(".qlp-opt").forEach(function (o) {
        o.classList.toggle("on", o.dataset.lang === id);
      });
      wrap.classList.remove("open");
    };
  });
}

/* ============================================================
   BOOT
   ============================================================ */
function boot() {
  var style = document.createElement("style");
  style.textContent = CSS;
  document.head.appendChild(style);

  if (PROTECTED.indexOf(page) !== -1) {
    mountMenu();
  } else {
    mountPill();
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

})();
   
