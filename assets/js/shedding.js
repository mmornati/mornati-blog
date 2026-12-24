// The load-shedding game: the rules of the post on a made-up house, one meter reading a second.
// Data and text: data/shedding.yaml, given by layouts/partials/notebook/shedding.html. Rules checked by scripts/ci/shedding_test.js.
(function () {
  var TRIP = 8, CONFIRM = 2, GAP = 2, CALM = 10, MARGIN = 1, HANDS_OFF = 60, REMIND = 30; // in readings (minutes), MARGIN in kVA

  function house(cfg) {
    var h = { t: 0, on: {}, cut: [], auto: true, dark: false }, free = {}, over = 0, above = 0, calm = 0, lastCut = -GAP, warned = -REMIND;
    var by = {};
    cfg.loads.forEach(function (l) { by[l.id] = l; h.on[l.id] = false; });
    // Tenths, so 0.1 + 0.2 never decides anything.
    h.power = function () {
      if (h.dark) return 0;
      return Math.round(cfg.loads.reduce(function (n, l) { return n + (h.on[l.id] ? l.kw : 0); }, cfg.base) * 10) / 10;
    };
    h.toggle = function (id) {
      if (h.dark) return null;
      var i = h.cut.indexOf(id);
      if (i >= 0) { // cut by the shedder, wanted by the human: the human wins
        h.cut.splice(i, 1);
        h.on[id] = true;
        free[id] = h.t + HANDS_OFF;
        return { type: "mine", id: id };
      }
      h.on[id] = !h.on[id];
      return null;
    };
    h.setAuto = function (yes) {
      h.auto = yes;
      if (!yes) { h.cut.forEach(function (id) { h.on[id] = true; }); h.cut = []; }
      over = calm = 0;
    };
    h.step = function () {
      if (h.dark) return null;
      h.t++;
      var p = h.power();
      above = p > cfg.limit ? above + 1 : 0;
      if (above >= TRIP) { h.dark = true; h.cut = []; return { type: "dark" }; }
      if (!h.auto) return null;
      if (p > cfg.threshold) {
        over++;
        calm = 0;
        if (over < CONFIRM || h.t - lastCut < GAP) return null;
        var next = cfg.loads.filter(function (l) { return l.cut && h.on[l.id] && !(free[l.id] > h.t); })
          .sort(function (a, b) { return a.cut - b.cut; })[0];
        if (next) {
          h.on[next.id] = false;
          h.cut.push(next.id);
          lastCut = h.t;
          return { type: "cut", id: next.id, kva: p };
        }
        if (h.t - warned < REMIND) return null;
        warned = h.t;
        return { type: "none" };
      }
      over = 0;
      if (!h.cut.length) { calm = 0; return null; }
      var last = h.cut[h.cut.length - 1];
      calm = p <= cfg.threshold - by[last].kw - MARGIN ? calm + 1 : 0;
      if (calm < CALM) return null;
      calm = 0;
      h.cut.pop();
      h.on[last] = true;
      return { type: "back", id: last };
    };
    return h;
  }
  if (typeof module !== "undefined") { module.exports = { house: house }; return; }

  document.querySelectorAll("[data-shedding]").forEach(function (root) {
    var cfg = JSON.parse(root.querySelector("script[type='application/json']").textContent), text = cfg.text;
    var number = new Intl.NumberFormat(document.documentElement.lang, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    var find = function (name) { return root.querySelector("[data-" + name + "]"); };
    var bar = find("bar"), kva = find("kva"), clock = find("clock"), log = find("log"), quiet = find("quiet"), dark = find("dark"), auto = find("auto");
    var buttons = root.querySelectorAll("[data-load]"), names = {}, h, timer;
    var scale = parseFloat(root.getAttribute("data-shedding"));
    cfg.loads.forEach(function (l) { names[l.id] = l.name; });

    function time() {
      var m = 18 * 60 + h.t;
      return String(Math.floor(m / 60) % 24).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
    }
    function draw() {
      var p = h.power();
      bar.style.transform = "scaleX(" + Math.min(p / scale, 1) + ")";
      bar.setAttribute("data-level", p > cfg.limit ? "over" : p > cfg.threshold ? "high" : "ok");
      kva.textContent = number.format(p) + " kVA";
      clock.textContent = time();
      buttons.forEach(function (b) {
        var id = b.getAttribute("data-load"), cut = h.cut.indexOf(id) >= 0;
        b.setAttribute("aria-pressed", String(h.on[id]));
        b.classList.toggle("is-cut", cut);
        b.disabled = h.dark;
        b.querySelector("[data-state]").textContent = cut ? text.cut : h.on[id] ? text.on : text.off;
      });
      root.classList.toggle("is-dark", h.dark);
      dark.hidden = !h.dark;
    }
    function tell(e) {
      if (!e) return;
      var li = document.createElement("li"), at = document.createElement("time");
      at.textContent = time();
      li.append(at, " " + text["e_" + e.type].replace("{load}", names[e.id]).replace("{kva}", e.kva ? number.format(e.kva) : ""));
      log.prepend(li);
      while (log.children.length > 6) log.lastChild.remove();
      quiet.hidden = true;
    }
    function run() {
      if (timer || h.dark) return;
      timer = setInterval(function () {
        if (document.hidden) return; // nobody is looking, the evening waits
        tell(h.step());
        draw();
        if (h.dark) { stop(); find("rearm").focus({ preventScroll: true }); }
      }, 1000);
    }
    function stop() { clearInterval(timer); timer = null; }
    function restart(on) {
      stop();
      h = house(cfg);
      h.setAuto(auto.checked);
      log.textContent = "";
      quiet.hidden = false;
      (on || []).forEach(h.toggle);
      draw();
      if (on) run();
    }
    buttons.forEach(function (b) {
      b.addEventListener("click", function () { tell(h.toggle(b.getAttribute("data-load"))); draw(); run(); });
    });
    auto.addEventListener("change", function () { h.setAuto(auto.checked); draw(); });
    find("evening").addEventListener("click", function () { restart(cfg.evening); });
    find("reset").addEventListener("click", function () { restart(); });
    find("rearm").addEventListener("click", function () { restart(); buttons[0].focus({ preventScroll: true }); });
    restart();
    root.hidden = false;
  });
})();
