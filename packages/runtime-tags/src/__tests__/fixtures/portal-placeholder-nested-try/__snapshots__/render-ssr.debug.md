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
UPDATE: body[class] "" => ""
UPDATE: body[class] "dark" => ""
UPDATE: body[class] "inner-ph" => ""
UPDATE: body[data-mode] "inner-ph" => null
UPDATE: body[data-mode] "outer-ph" => null
UPDATE: body[data-mode] null => null
REMOVE: main > span
INSERT: .inner, .outer
INSERT: .outer::text("outer")
```
