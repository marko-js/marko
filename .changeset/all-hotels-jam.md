---
"@marko/compiler": minor
---

Percent-encode `=` and `!` in template ids, as `;` and `,` are: they delimit ids in a list. Only the ids of templates whose path or custom id contains `=` or `!` change: their debug ids, custom `getTemplateId` results (such as base64 padding) and the optimized ids hashed from those paths, so rebuild server and client together.
