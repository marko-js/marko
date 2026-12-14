# Render
```html
<main>
  <span>
    t1-ph
  </span>
</main>
```

# Update
```html
<main>
  <span>
    t1-ph
  </span>
</main>
```
## Change
```
INSERT: t > span::text("done")
```

# Update
```html
<main>
  <span>
    t1-ph
  </span>
</main>
```
## Change
```
INSERT: t > span:nth-of-type(2)::text("m2")
```

# Update
```html
<main>
  <span
    class="t3"
  >
    done
  </span>
  <span
    class="t2"
  >
    m2
  </span>
  <span
    class="t1"
  >
    m1
  </span>
</main>
```
## Change
```
UPDATE: body[class] "" => ""
UPDATE: body[class] "t1" => ""
UPDATE: body[class] "t2" => ""
UPDATE: body[data-mode] "t1" => null
UPDATE: body[data-mode] "t2" => null
UPDATE: body[data-mode] null => null
REMOVE: main > span
INSERT: .t3, .t2, .t1
INSERT: .t1::text("m1")
```
