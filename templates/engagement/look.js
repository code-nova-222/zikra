/* Looks: the same moments in other colours and fonts. data.js look, or ?look= to preview another one.
   Do not edit per customer: set look in data.js. */
(function () {
  var LOOKS = {"rose": {"theme": "#FBE1E1"}, "lilac": {"theme": "#EFE6FF"}, "coral": {"theme": "#FFEDE3"}, "burgundy": {"theme": "#F5ECE4", "fonts": "El+Messiri:wght@400;600;700&family=Aref+Ruqaa:wght@400;700"}, "emerald": {"theme": "#EEF3EC", "fonts": "El+Messiri:wght@400;600;700&family=Aref+Ruqaa:wght@400;700"}, "navy": {"theme": "#EEF0F6", "fonts": "El+Messiri:wght@400;600;700&family=Aref+Ruqaa:wght@400;700"}};
  var D = window.EVENT || {}, q = new URLSearchParams(location.search).get("look");
  var id = LOOKS[q] ? q : LOOKS[D.look] ? D.look : null;
  if (!id) return;
  document.documentElement.setAttribute("data-look", id);
  var L = LOOKS[id];
  if (L.fonts) { var l = document.createElement("link"); l.rel = "stylesheet"; l.href = "https://fonts.googleapis.com/css2?family=" + L.fonts + "&display=swap"; document.head.appendChild(l); }
  var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = L.theme;
})();
