# Render
```html
<main>
  <span>
    loading
  </span>
</main>
<div
  class="ph-banner"
>
  Loading...
</div>
```

# Update
```html
<main>
  <span>
    error: fail
  </span>
</main>
<div
  class="err-banner"
>
  fail
</div>
```
## Change
```
UPDATE: body[class] "" => "errored"
UPDATE: body[class] "loading" => "errored"
UPDATE: body[data-phase] "loading" => "error"
UPDATE: body[data-phase] null => "error"
REMOVE: div
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("error: fail")
INSERT: .err-banner
INSERT: .err-banner::text("fail")
```

# Update
```js
assert.equal(document.querySelector(".ph-banner"), null);
assert.equal(document.body.dataset.phase, "error");
```
