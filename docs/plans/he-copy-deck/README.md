# Hebrew copy deck (for Yossi's edit)

## How Yossi edits (from 2026-11-30)

Yossi edits the Hebrew copy on the site itself, where he sees each text in place with its heading and picture.

- **Start:** `npm run he:edit` in this worktree. It starts the edit helper (`scripts/he-edit-server.mjs`, 127.0.0.1:3101) and the site in development mode (`next dev`, port 3100), and prints `Edit the site at http://he.localhost:3100/`. Ctrl+C stops both.
- **On the page:** with "Edit text" on (the corner control), he clicks a text, changes it in the panel and saves, or presses "Approve as is". A save writes the text into `data/he/` as `ok("...")` (approved); an emptied text becomes `""` and disappears from the site. Image descriptions, tab titles and other text that is not shown as text are under "Hidden texts on this page". "What changed" lists this session's saves, each with Undo (the old text comes back as a draft).
- **Record:** `docs/plans/he-copy-deck/edits-log.jsonl`, one line per save (`time, file, path, before, after, status`), is the record of what he approved.
- **After a session:** Vandam reviews the changes in `data/he/` and commits them (the helper never runs git).
- **The Google Doc below is superseded.** It is no longer kept in step with the site. It was not deleted or changed.

The rest of this file describes the earlier Google Doc workflow, kept for its history.

Yossi edits the Hebrew site copy in a Google Doc, not in code.

- **Doc:** https://docs.google.com/document/d/1BRNVS7wIkA7vedef8Q0NdSQfAxXQ-HnHc6JrpEfK3Us/edit (in his Drive, created 2026-11-24).
- **Map:** `2026-11-24-rows.json` holds every row exactly as exported: `id` (the code shown in the doc, for example `H02`), `file` (`data/he/<file>.ts`), `path` (export name and key path), `text`, and `stamped` (true when the site showed a ⟦טיוטה⟧ stamp: a claim or proposal). Since 2026-11-24 no row is stamped; the eleven that were are listed in the source map under "Was stamped on the page until 2026-11-24". The 2026-11-24 additions, clears and changes are in `.superpowers/sdd/2026-11-23-hebrew-site-implementation/copydeck/complete-changes.json`.
- **Export script:** `scripts/export-he-copy.ts`. Bundle and run:
  `npx esbuild scripts/export-he-copy.ts --bundle --platform=node --format=cjs --alias:@=. --outfile=<scratch>/export.cjs && node <scratch>/export.cjs <out.json>`

## Applying his edits

1. Read the doc (Drive `read_file_content`). Each table row is `text | code`.
2. For each code, compare the doc's text with `text` in the map. A difference is his edit.
3. Apply the edit at `file` + `path` in `data/he/`. His wording goes in verbatim. Text he edited is approved by him: wrap it in `ok()`. Text he did not touch stays a draft.
4. An emptied row means remove that text from the site. Text written under a table is an addition: ask where it goes if it is not obvious.
5. The same Hebrew string can appear under several codes (a button label used on three pages). If he changes one and not the others, apply only that one and tell him.
6. Re-export, and never regenerate the doc over his edits: a regenerated doc would be a new file and would lose his work.

## Keeping the doc in step with the site (added 2026-11-24)

`scripts/sync-he-copy-deck.py READ_DOC.json ROWS_NOW.json [--write-map]` computes the Docs requests that bring the doc in line with `data/he`: changed texts, cleared texts (the row stays, emptied) and new strings (appended as new rows with the next free code and a flag). Run it dry, apply the printed requests with the Docs connector, run it again with `--write-map`, then read the doc once more and run it dry: it must report zero changes.

It refuses to run when any doc row differs from the map. That means Yossi has edited the doc. Apply his edits to the site first (see "Applying his edits"), update the map, and only then sync.
