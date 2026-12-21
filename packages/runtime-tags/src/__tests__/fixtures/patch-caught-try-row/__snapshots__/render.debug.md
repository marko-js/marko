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
REMOVE: main::text("1")
REMOVE: main::text("Unavailable ")
INSERT: main::text("Unavailable "), main::text("1")
INSERT: main > p
```

# Update `{"rows":[{"key":1,"fail":true},{"key":3,"fail":true}]}`
```html
<main>
  Unavailable 1Unavailable 3
</main>
```
## Change
```
REMOVE: main > p
REMOVE: main::text("1")
REMOVE: main::text("Unavailable ")
INSERT: main::text("Unavailable "), main::text("1")
INSERT: main::text("Unavailable "), main::text("3")
```

# Update `{"rows":[{"key":1},{"key":3,"fail":true}]}`
```html
<main>
  <p>
    1
  </p>
  Unavailable 3
</main>
```
## Change
```
REMOVE: main::text("1")
REMOVE: main::text("3")
REMOVE: main::text("Unavailable ")
REMOVE: main::text("Unavailable ")
INSERT: main > p
UPDATE: main > p::text "" => "1"
INSERT: main::text("Unavailable "), main::text("3")
```
