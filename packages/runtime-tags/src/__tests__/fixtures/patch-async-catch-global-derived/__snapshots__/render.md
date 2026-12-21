# Render `{"promise":{},"$global":{"brand":"acme","serializedGlobals":["brand"]}}`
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

# Update `{"promise":{},"$global":{"brand":"bmce","serializedGlobals":["brand"]}}`
```html
<main>
  <p>
    bmce!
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
