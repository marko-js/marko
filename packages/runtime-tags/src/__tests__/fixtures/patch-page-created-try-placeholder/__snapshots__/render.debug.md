# Render `{"page":"a","promise":{}}`
```html
<main>
  <h1>
    A
  </h1>
</main>
```

# Update `{"page":"b","promise":{"value":"slow"}}`
```html
<main>
  <button>
    go
  </button>
  <p>
    slow
  </p>
</main>
```
## Change
```
INSERT: main::text("Loading")
REMOVE: main > h1
REMOVE: main::text("Loading")
INSERT: main > button
INSERT: main > p
```

# Update `{"page":"a","promise":{}}`
```html
<main>
  <h1>
    A
  </h1>
</main>
```
## Change
```
REMOVE: main > button
REMOVE: main > p
INSERT: main > h1
```
