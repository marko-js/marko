# Render
```html
<main>
  <span>
    outer-ph
  </span>
</main>
```

# Update
```html
<main>
  <span>
    outer-ph
  </span>
</main>
```
## Change
```
INSERT: t > span::text("inner")
```

# Update
```html
<main>
  <span
    class="inner"
  >
    inner
  </span>
  <span
    class="outer"
  >
    outer
  </span>
</main>
```
## Change
```
UPDATE: body[class] "" => "dark"
UPDATE: body[class] "" => "dark"
UPDATE: body[class] "dark" => "dark"
UPDATE: body[class] "inner-ph" => "dark"
UPDATE: body[data-mode] "inner-ph" => "inner"
UPDATE: body[data-mode] "outer-ph" => "inner"
UPDATE: body[data-mode] null => "inner"
UPDATE: body[data-mode] null => "inner"
REMOVE: main > span
INSERT: .inner, .outer
INSERT: .outer::text("outer")
```

# Update
```js
assert.equal(body.dataset.mode, "inner");
```
