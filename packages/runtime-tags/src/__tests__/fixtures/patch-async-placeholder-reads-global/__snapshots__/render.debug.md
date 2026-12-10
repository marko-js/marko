# Render `{"label":"first","promise":{},"$global":{"brand":"a","serializedGlobals":["brand"]}}`
```html
<main>
  <em>
    hi
  </em>
</main>
```

# Update `{"label":"second","promise":{"value":"slow"},"$global":{"brand":"b","serializedGlobals":["brand"]}}`
```html
<main>
  <em>
    slow
  </em>
</main>
```
## Change
```
INSERT: main > p
REMOVE: main > em
REMOVE: main > p
INSERT: main > em
UPDATE: p::text@0 "" => "second"
```
