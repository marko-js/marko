# Render `{"title":"Store","promise":{}}`
```html
<main>
  <h1>
    Store
  </h1>
  <em>
    hi
  </em>
</main>
```

# Update `{"title":"Store!","promise":{"value":"slow"}}`
```html
<main>
  <h1>
    Store!
  </h1>
  <em>
    slow
  </em>
</main>
```
## Change
```
INSERT: main > em
REMOVE: main > em
REMOVE: main > em
UPDATE: main > h1::text "Store" => "Store!"
INSERT: main > em
```
