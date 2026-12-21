# Render `{"show":false}`
```html
<main />
```

# Update `{"show":true,"promise":{}}`
```html
<main>
  <em>
    hi
  </em>
</main>
```
## Change
```
INSERT: main > em
```

# Update `{"show":true,"promise":{}}`
```html
<main>
  <p>
    boom
  </p>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > p
```
