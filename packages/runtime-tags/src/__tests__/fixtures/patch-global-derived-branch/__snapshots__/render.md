# Render `{"items":["a"]}`
```html
<main>
  <p>
    a
  </p>
</main>
```

# Update `{"items":["a","b"]}`
```html
<main>
  <p>
    a
  </p>
  <p>
    b
  </p>
</main>
```
## Change
```
INSERT: main > p:nth-of-type(2)
UPDATE: main > p:nth-of-type(2)::text " " => "b"
UPDATE: main > style::text "a" => "a+b"
```

# Update `{"items":[]}`
```html
<main />
```
## Change
```
REMOVE: main > p
REMOVE: main > p
REMOVE: main > style
```
