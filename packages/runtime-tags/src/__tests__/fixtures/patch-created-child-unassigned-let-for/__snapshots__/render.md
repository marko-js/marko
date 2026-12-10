# Render `{"on":false,"items":["a"]}`
```html
<button>
  0
</button>
<main>
  <div
    items="a"
  />
</main>
```

# Update `{"on":true,"items":["a","b"]}`
```html
<button>
  0
</button>
<main>
  <li>
    a
  </li>
  <li>
    b
  </li>
</main>
```
## Change
```
REMOVE: main > div
INSERT: main > li:nth-of-type(1)
INSERT: main > li:nth-of-type(2)
```

# Update `{"on":false,"items":["a"]}`
```html
<button>
  0
</button>
<main>
  <div
    items="a"
  />
</main>
```
## Change
```
REMOVE: main > li
REMOVE: main > li
INSERT: main > div
UPDATE: main > div[items] null => "a"
```

# Update `{"on":true,"items":["c"]}`
```html
<button>
  0
</button>
<main>
  <li>
    c
  </li>
</main>
```
## Change
```
REMOVE: main > div
INSERT: main > li
```
