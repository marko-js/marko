# Render `{"promise":{}}`
```html
<main>
  <em>
    ok
  </em>
  <p>
    ok
  </p>
  <button>
    0
  </button>
</main>
```

# Update `{"promise":{},"error":{}}`
```html
<main>
  <b>
    SHOWN_message1
  </b>
  <i>
    SHOWN_code2
  </i>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > em
REMOVE: main > p
INSERT: main > b
INSERT: main > i
```
