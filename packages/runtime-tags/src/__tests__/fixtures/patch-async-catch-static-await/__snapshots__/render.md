# Render `{"label":"a"}`
```html
<main>
  <p>
    a
  </p>
  <p>
    oops
  </p>
</main>
```

# Update `{"label":"b"}`
```html
<main>
  <p>
    b
  </p>
  <p>
    oops
  </p>
</main>
```
## Change
```
REMOVE: main > p
UPDATE: main > p:nth-of-type(1)::text "a" => "b"
INSERT: main > p:nth-of-type(2)
```
