# Render `{"promise":{}}`
```html
<main>
  <em>
    hi
  </em>
  <button>
    0
  </button>
</main>
```

# Update `{"promise":{"value":{}}}`
```html
<main>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > em
```

# Update `{"promise":{"value":"back"}}`
```html
<main>
  <em>
    back
  </em>
  <button>
    0
  </button>
</main>
```
## Change
```
INSERT: main > em
```
