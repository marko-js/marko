---
"@marko/runtime-tags": patch
---

Keep an uncontrolled radio group's checked radio when its default moves to another radio already in the group; before, the group could end with no radio checked, so its form sent no value. A radio created with a checked default now takes its group in Firefox as it does in Chromium, which also fixes a bound group ending with no radio checked.
