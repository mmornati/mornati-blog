// Quadretto: dress the notebook page for the reader's own date, and tell what happened on that day in tech.
// The calendar (window.nbQuadretto) is built from data/quadretto.yaml and shipped in this same file by
// layouts/partials/notebook/quadretto-script.html. Preview any day with ?quadretto=<id> or ?quadretto=2027-02-08.
(function () {
  var DAY = 86400000;
  // Whole days, so a daylight saving change never moves a feast.
  function utc(y, m, d) { return Date.UTC(y, m - 1, d); }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }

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

  // How many days the feast lasts when `now` falls in it, 0 when it doesn't.
  function lasts(when, now) {
    var y = now.getFullYear(), today = utc(y, now.getMonth() + 1, now.getDate());
    function range(from, to) { return today >= from && today <= to ? Math.round((to - from) / DAY) + 1 : 0; }
    function around(ref, span) { return range(ref + span[0] * DAY, ref + span[1] * DAY); }
    if (when.days) {
      // Compared as text: in a common year, a date made from 02-29 would slip to 1 March.
      var md = iso(today).slice(5), d = when.days;
      return md >= d[0] && md <= d[1] ? range(Date.parse(y + "-" + d[0]), Date.parse(y + "-" + d[1])) : 0;
    }
    if (when.dates) {
      return when.dates.reduce(function (n, s) {
        var r = s.split("/");
        return n || range(Date.parse(r[0]), Date.parse(r[1] || r[0]));
      }, 0);
    }
    if (when.easter) return around(easter(y), when.easter);
    if (when.nth) return around(nth(y, when.nth[0], when.nth[1], when.nth[2]), when.span || [0, 0]);
    if (when.yearday) return around(utc(y, 1, when.yearday), [0, 0]);
    return 0;
  }

  // The feasts of the day, the one to wear first: the shortest wins, equals take turns by year.
  // The night only counts when there is nothing to celebrate.
  function pick(moments, now, id) {
    if (id) return moments.filter(function (m) { return m.id === id; });
    var found = moments.map(function (m) { return { m: m, n: lasts(m.when, now) }; }).filter(function (x) { return x.n; });
    if (!found.length) {
      return moments.filter(function (m) {
        return m.when.hours && now.getHours() >= m.when.hours[0] && now.getHours() < m.when.hours[1];
      });
    }
    found.sort(function (a, b) { return a.n - b.n || (a.m.id < b.m.id ? -1 : 1); });
    var ties = found.filter(function (x) { return x.n === found[0].n; }).length;
    return found.splice(now.getFullYear() % ties, 1).concat(found).map(function (x) { return x.m; });
  }
  if (typeof module !== "undefined") { module.exports = { pick: pick, easter: easter }; return; }

  var root = document.querySelector("[data-quadretto]"), calendar = window.nbQuadretto;
  if (!root || !calendar) return;
  var fig = root.querySelector(".nb-quad__fig"), note = root.querySelector(".nb-quad__note");
  var small = note.querySelector("small"), src = note.querySelector(".nb-quad__src"), also = note.querySelector(".nb-quad__also");
  var all = note.querySelector(".nb-quad__all"), almanac = note.querySelector(".nb-quad__almanac");
  var base = root.getAttribute("data-quadretto"), version = "?v=" + root.getAttribute("data-version");

  var asked = new URLSearchParams(location.search).get("quadretto") || "";
  var date = /^(\d{4})-(\d\d)-(\d\d)$/.exec(asked);
  var now = date ? new Date(+date[1], date[2] - 1, +date[3], 12) : new Date();
  var day = iso(utc(now.getFullYear(), now.getMonth() + 1, now.getDate())).slice(5);
  var feasts = asked === "base" ? [] : pick(calendar, now, date ? "" : asked);
  // The hat won in the treasure hunt (hunt.js), for days with nothing to celebrate.
  try { if (!asked && !feasts.length && localStorage.getItem("nb-detective") === "1") feasts = [{ id: "detective" }]; } catch (e) { /* no storage, no hat */ }

  function get(path) {
    return fetch(base + path + version).then(function (r) { if (!r.ok) throw new Error(r.status); return r; });
  }
  function json(path) { return get(path).then(function (r) { return r.json(); }); }
  function aged(s) { return s.replace("{age}", now.getFullYear() - 2008); }
  function write(m, heading) {
    note.style.background = "var(--hl-" + m.hl + ")";
    small.textContent = heading;
    small.hidden = false;
    note.querySelector("b").textContent = aged(m.title);
    note.querySelector("p").textContent = aged(m.text);
    src.hidden = !m.url;
    if (m.url) { src.textContent = m.link; src.href = m.url; }
  }
  function mention(text, href) {
    var a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    also.append(also.hidden ? " " : " · ", a);
    also.hidden = false;
  }

  var dressed = !feasts.length ? Promise.resolve() : json(feasts[0].id + ".json").then(function (m) {
    fig.innerHTML = aged(m.svg); // our own drawing, built with the site
    write(m, m.name + " · " + m.date);
    all.hash = feasts[0].id;
  }).catch(function () {}); // the ordinary costume stays

  // Asked for on the first sign of interest, so a page nobody clicks costs nothing more.
  var story;
  function tell() {
    if (story) return story;
    var others = Promise.all(feasts.slice(1).map(function (f) {
      return json(f.id + ".json").then(function (m) { mention(m.name, all.pathname + "#" + f.id); });
    })).catch(function () {});
    var known = asked !== "base" && (date || !asked) && root.getAttribute("data-almanac").split(" ").indexOf(day.slice(0, 2)) >= 0;
    var fact = !known ? null : Promise.all([json("almanac-" + day.slice(0, 2) + ".json"), others]).then(function (r) {
      var f = r[0][day];
      if (!f) return;
      almanac.hash = "d" + day;
      if (feasts.length) {
        mention(f.year + ", " + f.title, almanac.href);
        almanac.hidden = true;
        return;
      }
      write(f, f.date);
      almanac.textContent = almanac.getAttribute("data-more"); // straight to the detail of the day
      all.hidden = true;
      return get("almanac/" + f.kind + ".svg").then(function (r) { return r.text(); }).then(function (svg) { fig.innerHTML = svg; });
    }).catch(function () {});
    story = Promise.all([dressed, others, fact]);
    return story;
  }
  fig.addEventListener("pointerenter", tell);
  fig.addEventListener("focus", tell);

  function toggle(open) {
    note.hidden = !open;
    fig.setAttribute("aria-expanded", String(open));
  }
  fig.addEventListener("click", function () {
    if (!note.hidden) { toggle(false); return; }
    // The note waits for its story, but never long.
    Promise.race([tell(), new Promise(function (r) { setTimeout(r, 700); })]).then(function () { toggle(true); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || note.hidden) return;
    if (note.contains(document.activeElement)) fig.focus();
    toggle(false);
  });
  document.addEventListener("click", function (e) { if (!note.hidden && !root.contains(e.target)) toggle(false); });
})();
