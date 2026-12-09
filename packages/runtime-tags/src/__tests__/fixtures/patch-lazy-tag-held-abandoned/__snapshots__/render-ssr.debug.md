# Render `{"show":false,"label":"a","later":{}}`
```html
<main />
```

# Update `{"show":true,"label":"b","later":{"value":"b"}}`

# Update abandon

# Update `{"show":true,"label":"b","later":{"value":"b"}}`

# Update Release

# Update `{"show":true,"label":"c","later":{}}`
```html
<main>
  <button>
    c:0
  </button>
  <p>
    c
  </p>
</main>
```
## Change
```
INSERT: main > button
INSERT: main > p
```
