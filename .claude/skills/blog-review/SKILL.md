---
name: blog-review
description: Apply every open review item (comments and inline edits) left on a blog post in the local review server, in one pass, keeping the EN/FR/IT translations in step, then answer each item. Use when the user runs /blog-review <post file>, or asks to "apply the review", "fix the comments" or "make a new version" of a post they reviewed with `make review`.
---

# Apply a post review in one pass

The user reviews a post in the local review UI (`make review`, http://127.0.0.1:8791). There they
edit text in place (already written to the source) and leave comments on blocks, on selected words
or on the whole post. Your job: handle **all** open items in a single pass, so the next look at the
post is a new version.

The argument is the post file, e.g. `content/en/posts/<folder>/index.md`. Without one, run
`python3 scripts/review/review.py pending` and take the posts it lists (ask if several).

## Steps

1. **Read the feedback**:
   `python3 scripts/review/review.py feedback <file>`
   It lists every open item with its block, and the translations of the post.
2. **Read the whole post** (and its translations) before changing anything: a comment often affects
   more than its block (a renamed term, a removed claim repeated in the summary, the front matter
   `description`/`summary`/`keyfigure`, and `mastodon`, the announcement, in the English post only).
3. **Apply everything**, in the source post:
   - *comment*: do what it asks. "Selected words" tell you exactly where. A comment on the whole post
     can touch any part, front matter included.
   - *edit*: the user's text is already in the file. Do not rewrite it; only fix an obvious typo it
     introduced and make the text around it flow.
   Keep the post's voice (first person, plain, concrete) and the rules of the repo (see memory and
   CLAUDE.md, e.g. what must stay discreet).
4. **Carry every change into the translations** (the files listed by `feedback`, matched by
   `translationKey`): same meaning, natural FR/IT, not word for word. Leave the review items of the
   translations alone unless asked.
5. **Answer each item**, so the UI shows it:
   - done: `python3 scripts/review/review.py resolve <file> <id> "<one line: what you changed>"`
   - unclear, contradictory, or you disagree: do not guess:
     `python3 scripts/review/review.py ask <file> <id> "<the question>"`
     The user answers in the UI and the item comes back open for the next pass.
6. **Check**: re-run `feedback` (nothing should stay open except your questions). If you touched a
   shortcode, a code block or the front matter, make sure the YAML still parses and every shortcode is
   closed. Do not commit or push unless asked.
7. **Report** in a few lines: what changed per item (ids), the questions you left, and the files
   touched. The user sees the word diff with the "Changes" toggle in the UI.

## Notes

- Review data lives in `.review/<lang>/<folder>.json` (gitignored). Use the CLI rather than editing
  it by hand; never write review files under `content/`.
- The UI polls the files every 2 seconds: it shows your edits and replies without a reload.
- Leave items in status `question` alone: they wait for the user.
