/* Looks: the same moments in other colours and fonts. data.js look, or ?look= to preview another one.
   Do not edit per customer: set look in data.js. */
(function () {
  var LOOKS = {"linen": {"theme": "#FBF1E6"}, "lavender": {"theme": "#F4EFFA"}, "peach": {"theme": "#FFF1E8"}, "sky": {"theme": "#EEF5FB"}};
  var D = window.EVENT || {}, q = new URLSearchParams(location.search).get("look");
  var id = LOOKS[q] ? q : LOOKS[D.look] ? D.look : null;
  if (!id) return;
  document.documentElement.setAttribute("data-look", id);
  var L = LOOKS[id];
  if (L.fonts) { var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + L.fonts + "&display=swap"; document.head.appendChild(l); }
  var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = L.theme;
})();
