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
REMOVE: main > em
UPDATE: main > h1::text "Store" => "Store!"
INSERT: main > em
```

# Update `{"title":"Store!!","promise":{"value":"slower"}}`
```html
<main>
  <h1>
    Store!!
  </h1>
  <em>
    slower
  </em>
</main>
```
## Change
```
REMOVE: main > em
UPDATE: main > h1::text "Store!" => "Store!!"
INSERT: main > em
```
