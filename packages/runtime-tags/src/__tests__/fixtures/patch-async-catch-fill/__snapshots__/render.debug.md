# Render `{"title":"first","promise":{}}`
```html
<main>
  <em>
    ok
  </em>
  <button>
    0
  </button>
</main>
```

# Update `{"title":"second","promise":{}}`
```html
<main>
  <p>
    second boom
  </p>
  <button>
    0
  </button>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > p
```
