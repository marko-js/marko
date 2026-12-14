# Render `{"promise":{}}`
```html
<main>
  <em>
    hi
  </em>
</main>
```

# Update `{"promise":{"value":{}}}`
```html
<main>
  <em>
    boom
  </em>
</main>
```
## Change
```
INSERT: main::text("loading")
REMOVE: main > em
REMOVE: main::text("loading")
INSERT: main > em
```
