/* ============================================================
   Quasar auth.js  —  v3 (3D Premium Nav)
   Har page ke <head> mein SABSE PEHLE:
   <script src="auth.js"></script>
   ============================================================ */
(function () {
  "use strict";

  var TOKEN_KEY = "quasar_token";
  var NAME_KEY  = "quasar_name";
  var CH_KEY    = "quasar_channel";

  var page  = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  var token = localStorage.getItem(TOKEN_KEY);

  var AUTH_PAGES = ["login.html", "signup.html"];
  var PROTECTED  = ["dashboard.html", "activity.html", "account.html"];

  /* ---------------- Route guards ---------------- */
  if (token && AUTH_PAGES.indexOf(page) !== -1) {
    location.replace("dashboard.html"); return;
  }
  if (!token && PROTECTED.indexOf(page) !== -1) {
    location.replace("login.html"); return;
  }
  if (page === "activity.html" && !localStorage.getItem(CH_KEY)) {
    location.replace("dashboard.html"); return;
  }

  /* ---------------- Public API ---------------- */
  window.QuasarAuth = {
    getToken:   function () { return localStorage.getItem(TOKEN_KEY); },
    getName:    function () { return localStorage.getItem(NAME_KEY) || ""; },
    isLoggedIn: function () { return !!localStorage.getItem(TOKEN_KEY); },
    getChannel: function () { return localStorage.getItem(CH_KEY) || ""; },
    hasChannel: function () { return !!localStorage.getItem(CH_KEY); },
    save: function (t, n) {
      localStorage.setItem(TOKEN_KEY, t);
      if (n) localStorage.setItem(NAME_KEY, n);
    },
    setChannel: function (ch) { localStorage.setItem(CH_KEY, ch); },
    logout: function () {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(NAME_KEY);
      localStorage.removeItem(CH_KEY);
      location.replace("login.html");
    }
  };

  /* ---------------- 3D Nav CSS ---------------- */
  var NAV_CSS = `
  /* ---- Burger button ---- */
  .qnav-burger{
    position:fixed; top:20px; right:20px; z-index:100;
    width:54px; height:54px; border-radius:17px; cursor:pointer;
    display:flex; flex-direction:column; align-items:center;
    justify-content:center; gap:5px;
    background:linear-gradient(145deg,rgba(255,255,255,.16),rgba(255,255,255,.03));
    border:1px solid rgba(255,255,255,.2);
    -webkit-backdrop-filter:blur(16px); backdrop-filter:blur(16px);
    box-shadow:0 12px 34px rgba(0,0,0,.55),
               inset 0 1px 0 rgba(255,255,255,.3),
               inset 0 -1px 0 rgba(0,0,0,.3);
    transition:transform .28s cubic-bezier(.2,.8,.2,1), box-shadow .28s;
  }
  .qnav-burger:hover{
    transform:translateY(-3px) scale(1.05);
    box-shadow:0 20px 46px rgba(124,92,255,.45),
               inset 0 1px 0 rgba(255,255,255,.35);
  }
  .qnav-burger:active{ transform:scale(.95); }
  .qnav-burger span{
    display:block; width:22px; height:2px; border-radius:2px;
    background:linear-gradient(90deg,#ffffff,#c4b5fd);
    transition:transform .4s cubic-bezier(.68,-.55,.27,1.55), opacity .25s;
  }
  .qnav-burger.open span:nth-child(1){ transform:translateY(7px) rotate(45deg); }
  .qnav-burger.open span:nth-child(2){ opacity:0; transform:scaleX(0); }
  .qnav-burger.open span:nth-child(3){ transform:translateY(-7px) rotate(-45deg); }

  /* ---- Overlay ---- */
  .qnav-overlay{
    position:fixed; inset:0; z-index:90;
    display:flex; flex-direction:column;
    align-items:center; justify-content:center; gap:13px;
    padding:80px 20px 40px;
    background:
      radial-gradient(circle at 50% 0%, rgba(124,92,255,.26), transparent 62%),
      radial-gradient(circle at 85% 90%, rgba(227,79,209,.18), transparent 55%),
      rgba(5,6,10,.88);
    -webkit-backdrop-filter:blur(26px) saturate(150%);
    backdrop-filter:blur(26px) saturate(150%);
    opacity:0; visibility:hidden;
    transition:opacity .35s ease, visibility .35s;
    perspective:1200px;
    overflow-y:auto;
  }
  .qnav-overlay.open{ opacity:1; visibility:visible; }

  .qnav-brand{
    font-size:13px; font-weight:700; letter-spacing:3px;
    text-transform:uppercase; color:rgba(255,255,255,.4);
    margin-bottom:10px;
    opacity:0; transform:translateY(-12px);
    transition:.45s .05s;
  }
  .qnav-overlay.open .qnav-brand{ opacity:1; transform:translateY(0); }

  /* ---- Menu items (3D cards) ---- */
  .qnav-item{
    width:min(360px,86vw);
    display:flex; align-items:center; gap:14px;
    padding:15px 20px; border-radius:18px;
    color:#fff; text-decoration:none;
    font-size:16px; font-weight:600; font-family:inherit;
    background:linear-gradient(145deg,rgba(255,255,255,.11),rgba(255,255,255,.02));
    border:1px solid rgba(255,255,255,.14);
    box-shadow:0 14px 36px rgba(0,0,0,.45),
               inset 0 1px 0 rgba(255,255,255,.2);
    transform:translateY(28px) rotateX(-14deg);
    opacity:0;
    transition:transform .55s cubic-bezier(.2,.8,.2,1),
               opacity .4s ease,
               box-shadow .28s, border-color .28s;
  }
  .qnav-overlay.open .qnav-item{
    transform:translateY(0) rotateX(0);
    opacity:1;
  }
  .qnav-overlay.open .qnav-item:nth-of-type(1){ transition-delay:.08s; }
  .qnav-overlay.open .qnav-item:nth-of-type(2){ transition-delay:.15s; }
  .qnav-overlay.open .qnav-item:nth-of-type(3){ transition-delay:.22s; }
  .qnav-overlay.open .qnav-item:nth-of-type(4){ transition-delay:.29s; }
  .qnav-overlay.open .qnav-item:nth-of-type(5){ transition-delay:.36s; }

  .qnav-item:hover{
    transform:translateY(-4px) scale(1.03);
    border-color:rgba(124,92,255,.75);
    box-shadow:0 24px 56px rgba(124,92,255,.4),
               inset 0 1px 0 rgba(255,255,255,.35);
  }
  .qnav-item:active{ transform:translateY(-1px) scale(.99); }

  .qnav-item .ic{
    width:38px; height:38px; flex-shrink:0; border-radius:12px;
    display:grid; place-items:center; font-size:17px;
    background:linear-gradient(145deg,rgba(124,92,255,.55),rgba(227,79,209,.35));
    box-shadow:inset 0 1px 0 rgba(255,255,255,.4),
               0 6px 18px rgba(124,92,255,.45);
  }
  .qnav-item .tx{ flex:1; text-align:left; }
  .qnav-item .ar{ color:rgba(255,255,255,.35); font-size:15px; }
  .qnav-item.danger .ic{
    background:linear-gradient(145deg,rgba(255,107,138,.55),rgba(255,107,138,.25));
    box-shadow:inset 0 1px 0 rgba(255,255,255,.35),
               0 6px 18px rgba(255,107,138,.35);
  }
  .qnav-item.danger:hover{
    border-color:rgba(255,107,138,.7);
    box-shadow:0 24px 56px rgba(255,107,138,.3);
  }

  /* Body scroll lock */
  body.qnav-lock{ overflow:hidden; }
  `;

  /* ---------------- Mount nav ---------------- */
  function mountNav() {
    if (PROTECTED.indexOf(page) === -1) return;

    var style = document.createElement("style");
    style.textContent = NAV_CSS;
    document.head.appendChild(style);

    /* Burger */
    var burger = document.createElement("div");
    burger.className = "qnav-burger";
    burger.setAttribute("role", "button");
    burger.setAttribute("aria-label", "Open menu");
    burger.innerHTML = "<span></span><span></span><span></span>";
    document.body.appendChild(burger);

    /* Overlay */
    var overlay = document.createElement("div");
    overlay.className = "qnav-overlay";

    var items = '<div class="qnav-brand">Quasar Menu</div>';
    items += '<a class="qnav-item" href="dashboard.html">' +
             '<span class="ic">&#9889;</span>' +
             '<span class="tx">Dashboard</span>' +
             '<span class="ar">&rsaquo;</span></a>';

    if (QuasarAuth.hasChannel()) {
      items += '<a class="qnav-item" href="activity.html">' +
               '<span class="ic">&#128200;</span>' +
               '<span class="tx">Agent Activity</span>' +
               '<span class="ar">&rsaquo;</span></a>';
    }

    items += '<a class="qnav-item" href="account.html">' +
             '<span class="ic">&#128100;</span>' +
             '<span class="tx">Account</span>' +
             '<span class="ar">&rsaquo;</span></a>';

    items += '<a class="qnav-item" href="index.html">' +
             '<span class="ic">&#127968;</span>' +
             '<span class="tx">Home</span>' +
             '<span class="ar">&rsaquo;</span></a>';

    items += '<a class="qnav-item danger" href="#" data-logout>' +
             '<span class="ic">&#128682;</span>' +
             '<span class="tx">Log out</span>' +
             '<span class="ar">&rsaquo;</span></a>';

    overlay.innerHTML = items;
    document.body.appendChild(overlay);

    /* Open / close */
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

    var logoutLink = overlay.querySelector("[data-logout]");
    if (logoutLink) {
      logoutLink.onclick = function (e) {
        e.preventDefault();
        QuasarAuth.logout();
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountNav);
  } else {
    mountNav();
  }
})();
