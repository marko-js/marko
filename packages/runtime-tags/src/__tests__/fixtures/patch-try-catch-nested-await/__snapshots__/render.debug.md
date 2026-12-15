# Render `{"a":{},"b":{}}`
```html
<main>
  <em>
    a1
  </em>
  <strong>
    b1
  </strong>
</main>
```

# Update `{"a":{},"b":{}}`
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

# Update `{"a":{},"b":{}}`
```html
<main>
  <em>
    a3
  </em>
  <strong>
    b3
  </strong>
</main>
```
## Change
```
REMOVE: main > span
INSERT: main > em
INSERT: main > strong
```
