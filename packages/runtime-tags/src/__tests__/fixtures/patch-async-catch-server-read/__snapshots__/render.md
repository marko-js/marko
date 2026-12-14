# Render `{"promise":{},"title":"first"}`
```html
<main>
  <em>
    ok
  </em>
</main>
```

# Update `{"promise":{},"title":"second"}`
```html
<main>
  <em>
    second
  </em>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > em
```

# Update `{"promise":{},"title":"third"}`
```html
<main>
  <em>
    third
  </em>
</main>
```
## Change
```
UPDATE: main > em::text "second" => "third"
```
