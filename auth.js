/* auth.js — Quasar auth only. No language code. */
(function () {
  "use strict";

  var API = "https://quasar-api-ysa5.onrender.com";
  var PROTECTED = ["dashboard", "activity", "account"];

  function getToken() {
    try { return localStorage.getItem("quasar_token") || ""; } catch (e) { return ""; }
  }
  function getName() {
    try { return localStorage.getItem("quasar_name") || ""; } catch (e) { return ""; }
  }
  function getChannel() {
    try { return localStorage.getItem("quasar_channel") || ""; } catch (e) { return ""; }
  }
  function logout() {
    try {
      localStorage.removeItem("quasar_token");
      localStorage.removeItem("quasar_name");
      localStorage.removeItem("quasar_lang");
    } catch (e) {}
    location.href = "login.html";
  }

  var page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
  var needAuth = PROTECTED.indexOf(page) !== -1;

  if (needAuth && !getToken()) {
    location.replace("login.html");
    return;
  }

  window.QuasarAuth = {
    getToken: getToken,
    getName: getName,
    getChannel: getChannel,
    logout: logout,
    api: API
  };
})();
