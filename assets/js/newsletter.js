/* The sign-up form's proof of work, against bots: Listmonk (ALTCHA) gives a small puzzle, the browser solves it when
   the form is sent, and the answer goes with the address. Nothing to click, no third party, no cookie.
   When there is no puzzle (ALTCHA off, or Listmonk not answering) the form is sent as it is, and Listmonk decides. */
(function () {
  "use strict";

  // The number n for which SHA-256(salt + n) is the challenge, or null.
  async function solve({ challenge, salt, maxNumber }, subtle) {
    const text = new TextEncoder(), size = 500;
    for (let from = 0; from <= maxNumber; from += size) {
      const count = Math.min(size, maxNumber - from + 1);
      const hashes = await Promise.all(Array.from({ length: count }, (_, i) => subtle.digest("SHA-256", text.encode(salt + (from + i)))));
      const i = hashes.findIndex((h) => Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, "0")).join("") === challenge);
      if (i >= 0) return from + i;
    }
    return null;
  }

  async function answer(url) {
    const res = await fetch(url, { cache: "no-store", credentials: "omit", signal: AbortSignal.timeout(8000) });
    if (!res.ok) return "";
    const puzzle = await res.json();
    if (puzzle.algorithm !== "SHA-256") return "";
    const number = await solve(puzzle, crypto.subtle);
    if (number === null) return "";
    const { algorithm, challenge, salt, signature } = puzzle;
    return btoa(JSON.stringify({ algorithm, challenge, number, salt, signature }));
  }

  if (typeof module !== "undefined") { module.exports = { solve }; return; }

  function start() {
    const form = document.querySelector(".nb-news__form[data-challenge]");
    if (!form) return;
    const button = form.querySelector("button"), label = button.textContent;
    const ready = () => { button.disabled = false; button.textContent = label; };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (button.disabled) return;
      button.disabled = true;
      button.textContent = form.dataset.wait;
      try { form.elements.altcha.value = await answer(form.dataset.challenge); } catch { form.elements.altcha.value = ""; }
      form.submit();
    });
    // Back from Listmonk's page: the browser may show this one as it was left.
    window.addEventListener("pageshow", (e) => { if (e.persisted) ready(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
