# Render `{"promise":{"value":{}}}`
```html
<main />
```

# Update
```html
<main>
  <p>
    oops
  </p>
</main>
```
## Change
```
INSERT: main > p
INSERT: main > p::text("oops")
```

# Update `{"promise":{}}`
```html
<main>
  <p>
    oops
  </p>
</main>
```
## Change
```
REMOVE: main > p
INSERT: main > p
```

# Update `{"promise":{}}`
```html
<main>
  <em>
    hi
  </em>
</main>
```
## Change
```
REMOVE: main > p
INSERT: main > em
```
