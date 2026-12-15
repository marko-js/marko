# Render `{"promise":{}}`
```html
<main>
  <em>
    ok
  </em>
  <strong>
    v1
  </strong>
</main>
```

# Update `{"promise":{}}`
```html
<main>
  <span>
    boom
  </span>
</main>
```
## Change
```
REMOVE: main > em
REMOVE: main > strong
INSERT: main > span
```

# Update `{"promise":{}}`
```html
<main>
  <em>
    ok
  </em>
  <strong>
    v3
  </strong>
</main>
```
## Change
```
REMOVE: main > span
INSERT: main > em
UPDATE: main > em::text " " => "ok"
INSERT: main > strong
```
