# Render `{"show":false,"label":"a","$global":{"n":"abc","serializedGlobals":["n"]}}`
```html
<main />
```

# Update `{"show":true,"label":"b","$global":{"n":"abc","serializedGlobals":["n"]}}`
```html
<main>
  <p
    class="a"
  >
    b
  </p>
</main>
```
## Change
```
INSERT: main > style, .a
```
