# Render `{"label":"first","promise":{}}`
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

# Update `{"label":"second","promise":{"value":"slow"}}`
```html
<main>
  <em>
    slow
  </em>
  <button>
    0
  </button>
</main>
```
## Change
```
INSERT: main > p
REMOVE: main > em
REMOVE: main > p
INSERT: main > em
UPDATE: p::text " " => "second"
```
