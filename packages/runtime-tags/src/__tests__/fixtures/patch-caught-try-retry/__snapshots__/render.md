# Render `{"show":true,"fail":true}`
```html
<main>
  Unavailable
</main>
```

# Update `{"show":true,"fail":true}`
```html
<main>
  Unavailable
</main>
```
## Change
```
REMOVE: main::text("Unavailable")
INSERT: main::text("Unavailable")
```

# Update
```html
<main />
```
## Change
```
REMOVE: main::text("Unavailable")
```

# Update `{"show":true}`
```html
<main>
  <p>
    Ready
  </p>
</main>
```
## Change
```
INSERT: main > p
```

# Update `{"show":true,"fail":true}`
```html
<main>
  Unavailable
</main>
```
## Change
```
REMOVE: main > p
INSERT: main::text("Unavailable")
```

# Update `{"show":true,"fail":true}`
```html
<main>
  Unavailable
</main>
```
## Change
```
REMOVE: main::text("Unavailable")
INSERT: main::text("Unavailable")
```
