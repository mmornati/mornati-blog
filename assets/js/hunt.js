// Quadretto's passphrase: the three steps that need a script (2, 5 and the lock) and the button of the reward page.
// Nothing is sent: the lock only asks this site whether the page named after the five words exists.
(function () {
  // "Pause, RESPIRE  vérifie…" -> "pause-respire-verifie…"
  function slug(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }
  if (typeof module !== "undefined") { module.exports = { slug: slug }; return; }

  function step(n) { return document.querySelector('[data-hunt="' + n + '"]'); }

  var robot = step(2);
  if (robot) {
    var check = robot.querySelector("button"), box = robot.querySelector("textarea"), say = robot.querySelector("[role=status]");
    check.addEventListener("click", function () {
      var d = check.dataset;
      Promise.resolve().then(function () { return navigator.clipboard.writeText(d.clip); }).then(function () {
        check.classList.add("is-done");
        say.textContent = d.shown;
        box.value = "";
      }, function () {
        say.textContent = d.refused;
        box.value = d.clip;
      });
      box.focus();
    });
  }

  var widget = step(5);
  if (widget) {
    var enter = widget.querySelector("button"), seen = widget.querySelector("dl");
    enter.addEventListener("click", function () {
      var t = JSON.parse(enter.dataset.sees), page = document.documentElement;
      var room = page.scrollHeight - innerHeight;
      var rows = [
        [t.time, new Date().toLocaleTimeString(page.lang, { hour: "2-digit", minute: "2-digit" }) + ", " + Intl.DateTimeFormat().resolvedOptions().timeZone],
        [t.lang, navigator.language],
        [t.screen, screen.width + " × " + screen.height],
        [t.scheme, page.classList.contains("dark") ? t.dark : t.light],
        [t.read, (room > 0 ? Math.min(100, Math.round(scrollY / room * 100)) : 100) + " %"],
        [t.from, document.referrer || t.none],
        [enter.dataset.word, enter.dataset.last],
      ];
      seen.replaceChildren();
      rows.forEach(function (r) {
        var dt = document.createElement("dt"), dd = document.createElement("dd");
        dt.textContent = r[0];
        dd.textContent = r[1];
        seen.append(dt, dd);
      });
      seen.hidden = false;
    });
  }

  var lock = step(6);
  if (lock) {
    var form = lock.querySelector("form"), field = form.querySelector("input"), answer = lock.querySelector("[role=status]");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = form.dataset, words = slug(field.value);
      if (words === d.password) { answer.textContent = d.decoy; return; }
      if (words.split("-").length !== 5) { answer.textContent = d.count; return; }
      var url = d.base + words + "/";
      fetch(url, { method: "HEAD" }).then(function (r) {
        if (r.ok) location.href = url;
        else answer.textContent = r.status === 404 ? d.wrong : d.offline;
      }).catch(function () { answer.textContent = d.offline; });
    });
  }

  // The hat: kept in this browser, read by quadretto.js on days without a feast.
  var wear = document.querySelector(".nb-hunt__wear");
  if (wear) {
    var hat = wear.querySelector("button"), told = wear.querySelector("[role=status]"), KEY = "nb-detective";
    var show = function (on) {
      hat.setAttribute("aria-pressed", String(on));
      hat.textContent = on ? hat.dataset.remove : hat.dataset.wear;
    };
    try {
      show(localStorage.getItem(KEY) === "1");
      wear.hidden = false;
      hat.addEventListener("click", function () {
        var on = localStorage.getItem(KEY) !== "1";
        if (on) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY);
        show(on);
        told.textContent = on ? hat.dataset.worn : hat.dataset.removed;
      });
    } catch (e) { /* storage refused: no hat, no button */ }
  }
})();
