# Render
```html
<main>
  <span>
    placeholder
  </span>
</main>
<div
  class="loading-banner"
>
  Loading...
</div>
<em>
  please wait
</em>
```

# Update
```js
assert.equal(body.dataset.nested, "pending");
assert.ok(body.querySelector("em"));
```

# Update
```html
<main>
  <span>
    Loaded
  </span>
</main>
<div
  class="loaded-banner"
>
  Loaded
</div>
```
## Change
```
UPDATE: body[class] "" => "is-loaded"
UPDATE: body[class] "is-loading" => "is-loaded"
UPDATE: body[data-nested] "pending" => null
UPDATE: body[data-status] "loading" => "ready"
UPDATE: body[data-status] null => "ready"
UPDATE: body[style] "" => "--phase: 1;"
UPDATE: body[style] "--phase: 0;" => "--phase: 1;"
REMOVE: div
REMOVE: em
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("Loaded")
INSERT: .loaded-banner
INSERT: .loaded-banner::text("Loaded")
```

# Update
```js
assert.equal(body.dataset.nested, undefined);
assert.equal(body.querySelector("em, .loading-banner"), null);
assert.equal(body.dataset.status, "ready");
```
