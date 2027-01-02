// Payback of a solar installation with the reader's own numbers. Put on the page by scripts/solar_page.py.
(function () {
  // Energy used at home saves the price paid, which may rise; the surplus is sold at a price fixed by contract.
  function gain(v, year) {
    var used = Math.min(Math.max(v.share, 0), 100) / 100;
    return v.production * (used * v.price * Math.pow(1 + v.rise / 100, year) + (1 - used) * v.sale);
  }
  function payback(v) {
    for (var y = 0, left = v.cost; y < 60; y++) {
      var g = gain(v, y);
      if (g >= left) return g ? y + left / g : y;
      left -= g;
    }
    return null;
  }
  function net(v, years) {
    for (var y = 0, sum = -v.cost; y < years; y++) sum += gain(v, y);
    return sum;
  }
  if (typeof module !== "undefined") { module.exports = { gain: gain, payback: payback, net: net }; return; }

  var form = document.querySelector("[data-calc]");
  if (!form) return;
  var data = JSON.parse(form.getAttribute("data-calc")), lang = document.documentElement.lang;
  var euro = new Intl.NumberFormat(lang, { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  var one = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  function out(name, text) { form.querySelector('[data-out="' + name + '"]').textContent = text; }
  function draw() {
    var v = {}, ok = true;
    Object.keys(data.start).forEach(function (k) {
      v[k] = form.elements[k].valueAsNumber;
      if (!isFinite(v[k])) ok = false;
    });
    if (!ok) { ["gain", "payback", "net"].forEach(function (k) { out(k, "–"); }); return; }
    var years = payback(v);
    out("gain", euro.format(gain(v, 0)));
    out("payback", years === null ? data.never : data.years.replace("{n}", one.format(years)));
    out("net", euro.format(net(v, 20)));
  }
  Object.keys(data.start).forEach(function (k) { form.elements[k].value = data.start[k]; });
  form.addEventListener("input", draw);
  draw();
})();
