# Render `{"rows":[{"key":1,"fail":true}]}`
```html
<main>
  Unavailable 1
</main>
```

# Update `{"rows":[{"key":1,"fail":true},{"key":2}]}`
```html
<main>
  Unavailable 1
  <p>
    2
  </p>
</main>
```
## Change
```
INSERT: main > p
UPDATE: main > p::text "" => "2"
```

# Update `{"rows":[{"key":1,"fail":true},{"key":3,"fail":true}]}`
```html
<main>
  Unavailable 1Unavailable 3
</main>
```
## Change
```
INSERT: main > p
REMOVE: main > p
REMOVE: main > p
INSERT: main::text("Unavailable "), main::text("3")
```

# Update `{"rows":[{"key":1},{"key":3,"fail":true}]}`
