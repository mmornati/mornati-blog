// Small surprises: a few words the search box answers itself, the Konami code, and a note in the browser's console.
// The text (window.nbEggs) is built from data/eggs.yaml and shipped in this same file by
// layouts/partials/notebook/eggs-script.html.
(function () {
  function find(commands, typed) {
    var term = typed.trim().toLowerCase();
    return commands.filter(function (c) { return new RegExp(c.match).test(term); })[0] || null;
  }
  if (typeof module !== "undefined") { module.exports = { find: find }; return; }

  var data = window.nbEggs;
  if (!data) return;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---- The search box ----
  var input = document.getElementById("search-query"), results = document.getElementById("search-results");
  if (input && results) {
    var box = document.createElement("div");
    box.className = "nb-egg";
    box.setAttribute("role", "status");
    results.before(box);
    var current = null;

    var show = function (c) {
      box.textContent = "";
      results.classList.remove("is-dropped");
      if (!c) return;
      var note = document.createElement("div"), body = document.createElement("div");
      var title = document.createElement("b"), text = document.createElement("p");
      note.className = "nb-egg__note";
      note.style.background = "var(--hl-" + c.hl + ")";
      title.textContent = c.title;
      text.textContent = c.text;
      body.append(title, text);
      if (c.url) {
        var a = document.createElement("a");
        a.href = c.url;
        a.textContent = c.link;
        body.append(a);
      }
      note.append(body);
      if (c.effect === "costume") {
        // Wait for the costume: its name is part of the sentence.
        costume().then(function (m) {
          if (current !== c) return;
          var fig = document.createElement("div");
          fig.className = "nb-egg__fig";
          fig.innerHTML = m.svg.replace("{age}", new Date().getFullYear() - 2008); // our own drawing, built with the site
          text.textContent = c.text.replace("{name}", m.name).replace("{date}", m.date);
          note.prepend(fig);
          box.append(note);
        }).catch(function () {});
        return;
      }
      box.append(note);
      if (c.effect === "drop" && !still.matches) {
        results.classList.add("is-dropped");
        setTimeout(function () { results.classList.remove("is-dropped"); }, 1600);
      }
    };
    input.addEventListener("input", function () {
      var c = find(data.commands, input.value);
      if (c === current) return;
      current = c;
      show(c);
    });
  }

  var last;
  function costume() {
    var ids = (window.nbQuadretto || []).map(function (m) { return m.id; }).filter(function (id) { return id !== last; });
    last = ids[Math.floor(Math.random() * ids.length)];
    return fetch(data.quadretto + last + ".json?v=" + data.version).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  // ---- The Konami code ----
  var code = "ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight b a".split(" "), at = 0, shed = null;
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && shed) { restore(); return; }
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === code[at]) at++;
    else if (!(key === "ArrowUp" && at === 2)) at = key === code[0] ? 1 : 0; // a third "up" is still two "up"
    if (at < code.length) return;
    at = 0;
    if (!shed) overload();
  });
  // The blocks of the page: the first level, from the main content down, that has a few of them.
  function blocks() {
    var el = document.getElementById("main-content"), kids = [];
    while (el) {
      kids = Array.from(el.children).filter(function (k) { return k.offsetHeight > 0; });
      if (kids.length > 2 || !kids.length) break;
      el = kids.sort(function (a, b) { return b.offsetHeight - a.offsetHeight; })[0];
    }
    return kids.slice(0, 12).reverse();
  }
  function overload() {
    var list = still.matches ? [] : blocks(), done = [];
    shed = { list: done, timer: null, note: null };
    (function next() {
      if (!list.length) { note(); return; }
      var el = list.shift();
      el.classList.add("is-shed");
      done.push(el);
      shed.timer = setTimeout(next, 260);
    })();
  }
  function note() {
    var t = data.konami, box = document.createElement("div"), b = document.createElement("b"), p = document.createElement("p");
    var a = document.createElement("a"), back = document.createElement("button");
    box.className = "nb-konami";
    box.setAttribute("role", "status");
    b.textContent = t.title;
    p.textContent = t.text;
    a.textContent = t.link;
    a.href = data.game;
    back.type = "button";
    back.textContent = t.back;
    back.addEventListener("click", restore);
    box.append(b, p, a, back);
    document.body.append(box);
    shed.note = box;
  }
  function restore() {
    var list = shed.list;
    clearTimeout(shed.timer);
    if (shed.note) shed.note.remove();
    shed = null;
    (function next() {
      var el = list.pop();
      if (!el) return;
      el.classList.remove("is-shed");
      setTimeout(next, 90);
    })();
  }

  // ---- The console ----
  var page = [
    "   ________",
    "  |      |_\\",
    "  |  o  o  |",
    " /|   \\_/  |\\",
    "  |________|",
    "    |    |",
    "   -'    '-",
  ].join("\n");
  console.log("%c" + page + "\n", "font-family: monospace; line-height: 1.2");
  console.log(data.console.hello + "\n" + data.console.tip + "\n" + data.console.game + " https://breach-game.github.io/breach/");
})();
