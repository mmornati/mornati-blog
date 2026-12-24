// Cmd/Ctrl+K search, backed by Pagefind instead of the theme's Fuse.js index.
//
// The theme loaded one index.json holding every page of the three languages (~2.2 MB, ~730 KB
// gzipped) and matched exact substrings only. Pagefind builds a chunked index per language at build
// time (scripts/ci/build.sh, pagefind.yml): the modal loads a few KB per query, searches only the
// language of the page it is open on, stems words and returns a highlighted excerpt.
//
// The modal markup, the "/" and Esc shortcuts and the arrow/Enter navigation are the theme's
// (layouts/partials/search.html), kept as they were.
var showButton = document.getElementById("search-button");
var showButtonMobile = document.getElementById("search-button-mobile");
var hideButton = document.getElementById("close-search-button");
var wrapper = document.getElementById("search-wrapper");
var modal = document.getElementById("search-modal");
var input = document.getElementById("search-query");
var output = document.getElementById("search-results");
var first = output.firstChild;
var last = output.lastChild;
var searchVisible = false;
var hasResults = false;
var pagefind = null;
var loading = null;
var lastTerm = "";

showButton ? showButton.addEventListener("click", displaySearch) : null;
showButtonMobile ? showButtonMobile.addEventListener("click", displaySearch) : null;
hideButton.addEventListener("click", hideSearch);
wrapper.addEventListener("click", hideSearch);
modal.addEventListener("click", function (event) {
  event.stopPropagation();
  event.stopImmediatePropagation();
  return false;
});
document.addEventListener("keydown", function (event) {
  if (event.key == "/") {
    const active = document.activeElement;
    const tag = active.tagName;
    const isInputField = tag === "INPUT" || tag === "TEXTAREA" || active.isContentEditable;
    if (!searchVisible && !isInputField) {
      event.preventDefault();
      displaySearch();
    }
  }
  if (event.key == "Escape") {
    hideSearch();
  }
  if (event.key == "ArrowDown") {
    if (searchVisible && hasResults) {
      event.preventDefault();
      if (document.activeElement == input) {
        first.focus();
      } else if (document.activeElement == last) {
        last.focus();
      } else {
        document.activeElement.parentElement.nextSibling.firstElementChild.focus();
      }
    }
  }
  if (event.key == "ArrowUp") {
    if (searchVisible && hasResults) {
      event.preventDefault();
      if (document.activeElement == input) {
        input.focus();
      } else if (document.activeElement == first) {
        input.focus();
      } else {
        document.activeElement.parentElement.previousSibling.firstElementChild.focus();
      }
    }
  }
  if (event.key == "Enter") {
    if (searchVisible && hasResults) {
      event.preventDefault();
      if (document.activeElement == input) {
        first.focus();
      } else {
        document.activeElement.click();
      }
    }
  }
});

// Enter with no result to open used to submit the form and reload the page.
input.form.addEventListener("submit", function (event) {
  event.preventDefault();
});

input.addEventListener("input", function () {
  executeQuery(this.value);
});

function displaySearch() {
  loadPagefind();
  if (!searchVisible) {
    document.body.style.overflow = "hidden";
    wrapper.style.visibility = "visible";
    input.focus();
    searchVisible = true;
  }
}

function hideSearch() {
  if (searchVisible) {
    document.body.style.overflow = "visible";
    wrapper.style.visibility = "hidden";
    input.value = "";
    input.dispatchEvent(new Event("input")); // eggs.js clears its note too
    lastTerm = "";
    output.innerHTML = "";
    document.activeElement.blur();
    searchVisible = false;
  }
}

function loadPagefind() {
  if (!loading) {
    var src = wrapper.getAttribute("data-pagefind") || "/pagefind/pagefind.js";
    loading = import(src)
      .then(function (mod) {
        pagefind = mod;
        return pagefind.options({ excerptLength: 24 });
      })
      .then(function () {
        pagefind.init();
        if (input.value) executeQuery(input.value);
      })
      .catch(function () {
        // No index: `hugo server` alone does not run Pagefind; scripts/ci/build.sh does.
        console.warn("search: no Pagefind index at " + src);
        loading = null;
        showMessage(wrapper.getAttribute("data-unavailable") || "Search is unavailable.");
      });
  }
  return loading;
}

function escapeHTML(text) {
  var div = document.createElement("div");
  div.textContent = text == null ? "" : String(text);
  return div.innerHTML;
}

function showMessage(text) {
  hasResults = false;
  output.innerHTML = '<li class="nb-search-empty">' + escapeHTML(text) + "</li>";
}

async function executeQuery(term) {
  lastTerm = term;
  if (!term.trim()) {
    hasResults = false;
    output.innerHTML = "";
    return;
  }
  if (!pagefind) {
    loadPagefind();
    return;
  }
  var search = await pagefind.debouncedSearch(term, {}, 150);
  // null: a newer keystroke superseded this query.
  if (search === null || term !== lastTerm) return;
  if (!search.results.length) {
    showMessage((wrapper.getAttribute("data-empty") || "No results for “{q}”.").replace("{q}", term));
    return;
  }
  var data = await Promise.all(
    search.results.slice(0, 12).map(function (r) {
      return r.data();
    }),
  );
  if (term !== lastTerm) return;

  // Pagefind escapes the page text in excerpts and only adds <mark> around the matched words.
  output.innerHTML = data
    .map(function (item) {
      var meta = item.meta || {};
      var info = [meta.section, meta.date].filter(Boolean).map(escapeHTML).join('<span class="px-2 text-primary-500">&middot;</span>');
      return (
        '<li class="mb-2">' +
        '<a class="flex items-center px-3 py-2 rounded-md appearance-none bg-neutral-100 dark:bg-neutral-700 focus:bg-primary-100 hover:bg-primary-100 dark:hover:bg-primary-900 dark:focus:bg-primary-900 focus:outline-dotted focus:outline-transparent focus:outline-2" href="' +
        escapeHTML(item.url) +
        '" tabindex="0">' +
        '<div class="grow">' +
        '<div class="-mb-1 text-lg font-bold">' +
        escapeHTML(meta.title || item.url) +
        "</div>" +
        (info ? '<div class="text-sm text-neutral-500 dark:text-neutral-400">' + info + "</div>" : "") +
        '<div class="text-sm nb-search-excerpt">' +
        item.excerpt +
        "</div>" +
        "</div>" +
        '<div class="ml-2 ltr:block rtl:hidden text-neutral-500">&rarr;</div>' +
        '<div class="mr-2 ltr:hidden rtl:block text-neutral-500">&larr;</div>' +
        "</a></li>"
      );
    })
    .join("");
  hasResults = true;
  first = output.firstChild.firstElementChild;
  last = output.lastChild.firstElementChild;
}
