// Quadretto: dress the notebook page for the reader's own date. The calendar comes from data/quadretto.yaml.
// Preview any day with ?quadretto=<id> or ?quadretto=2027-02-08.
(function () {
  var DAY = 86400000;
  // Whole days, so a daylight saving change never moves a feast.
  function utc(y, m, d) { return Date.UTC(y, m - 1, d); }

  // Easter Sunday, Gregorian calendar (anonymous algorithm).
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100;
    var h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
    var l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
    var m = Math.floor((a + 11 * h + 22 * l) / 451);
    var n = h + l - 7 * m + 114;
    return utc(y, Math.floor(n / 31), (n % 31) + 1);
  }

  // The nth weekday of a month; -1 is the last one.
  function nth(y, m, weekday, n) {
    if (n < 0) {
      var last = utc(y, m + 1, 0);
      return last - ((new Date(last).getUTCDay() - weekday + 7) % 7) * DAY + (n + 1) * 7 * DAY;
    }
    var first = utc(y, m, 1);
    return first + (((weekday - new Date(first).getUTCDay() + 7) % 7) + (n - 1) * 7) * DAY;
  }

  function matches(when, now) {
    var y = now.getFullYear(), today = utc(y, now.getMonth() + 1, now.getDate());
    function within(ref, span) { return today >= ref + span[0] * DAY && today <= ref + span[1] * DAY; }
    if (when.days) {
      var md = new Date(today).toISOString().slice(5, 10);
      return md >= when.days[0] && md <= when.days[1];
    }
    if (when.easter) return within(easter(y), when.easter);
    if (when.nth) return within(nth(y, when.nth[0], when.nth[1], when.nth[2]), when.span || [0, 0]);
    if (when.yearday) return within(utc(y, 1, when.yearday), [0, 0]);
    if (when.hours) return now.getHours() >= when.hours[0] && now.getHours() < when.hours[1];
    return false;
  }

  function pick(moments, now, id) {
    return moments.filter(function (m) { return id ? m.id === id : matches(m.when, now); })[0];
  }
  if (typeof module !== "undefined") { module.exports = { pick: pick, easter: easter }; return; }

  var root = document.querySelector("[data-quadretto]");
  if (!root) return;
  var fig = root.querySelector(".nb-quad__fig"), note = root.querySelector(".nb-quad__note");
  function toggle(open) {
    note.hidden = !open;
    fig.setAttribute("aria-expanded", String(open));
  }
  fig.addEventListener("click", function () { toggle(note.hidden); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || note.hidden) return;
    if (note.contains(document.activeElement)) fig.focus();
    toggle(false);
  });
  document.addEventListener("click", function (e) { if (!note.hidden && !root.contains(e.target)) toggle(false); });

  var asked = new URLSearchParams(location.search).get("quadretto") || "";
  var date = /^(\d{4})-(\d\d)-(\d\d)$/.exec(asked);
  var now = date ? new Date(+date[1], date[2] - 1, +date[3], 12) : new Date();
  if (asked === "base") return;
  var moment = pick(JSON.parse(root.getAttribute("data-moments")), now, date ? "" : asked);
  if (!moment) return;
  fetch(moment.src).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (m) {
    function aged(s) { return s.replace("{age}", now.getFullYear() - 2008); }
    fig.innerHTML = aged(m.svg); // our own drawing, built with the site
    note.style.background = "var(--hl-" + m.hl + ")";
    var when = note.querySelector("small");
    when.textContent = m.name + " · " + m.date;
    when.hidden = false;
    note.querySelector("b").textContent = aged(m.title);
    note.querySelector("p").textContent = aged(m.text);
    var a = note.querySelector(".nb-quad__src");
    a.hidden = !m.url;
    if (m.url) { a.textContent = m.link; a.href = m.url; }
    note.querySelector(".nb-quad__all").hash = moment.id;
  }).catch(function () {}); // the ordinary costume stays
})();
