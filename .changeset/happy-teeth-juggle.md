---
"@marko/compiler": patch
---

Resolve competing tags in group name order so a running dev server and a fresh build choose the same template. A tag renamed in `marko-tag.json` no longer hides the tags inside a group of the same name. When several Class API entries differ only by extension, the first filename in sorted order wins.
