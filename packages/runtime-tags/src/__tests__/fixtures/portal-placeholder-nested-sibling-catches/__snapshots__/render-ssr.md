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
INSERT: t > span::text("c1")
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
INSERT: t > span:nth-of-type(2)::text("c2")
```

# Update
```html
<main>
  <span
    class="c1"
  >
    c1
  </span>
  <span
    class="c2"
  >
    c2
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
UPDATE: body[class] "dark" => "dark"
UPDATE: body[data-i] null => "n1-err"
UPDATE: body[data-mode] "outer-ph" => "n2-err"
UPDATE: body[data-mode] null => "n2-err"
REMOVE: main > span
INSERT: .c1, .c2, .outer
INSERT: .outer::text("outer")
```
