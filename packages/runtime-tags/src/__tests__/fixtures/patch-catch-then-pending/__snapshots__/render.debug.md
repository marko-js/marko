# Render `{"promise":{},"detail":"a"}`
```html
<main>
  <span>
    ok
  </span>
  <button>
    0
  </button>
</main>
```

# Update `{"promise":{},"detail":"b"}`
```html
<main>
  <p>
    b
  </p>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > span
INSERT: main > p
```

# Update `{"promise":{"value":2},"detail":"c"}`
```html
<main>
  <span>
    ok
  </span>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > p
INSERT: main > span
```
