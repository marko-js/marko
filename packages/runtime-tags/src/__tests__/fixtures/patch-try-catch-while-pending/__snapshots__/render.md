# Render `{"$global":{"name":"a","promise":{"value":"x"}}}`
```html
<main>
  <i>
    loading
  </i>
</main>
```

# Update `{"$global":{"name":"b","promise":{"value":"x"}}}`

# Update
```html
<main>
  <em>
    b x
  </em>
</main>
```
## Change
```
REMOVE: main > i
INSERT: main > em
INSERT: main > em::text("b")
UPDATE: main > em::text@0 "a" => "b"
INSERT: main > em::text(" ")
INSERT: main > em::text("x")
```
