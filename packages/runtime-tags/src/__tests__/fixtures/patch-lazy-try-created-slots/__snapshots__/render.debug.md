# Render `{"show":false}`
```html
<main />
```

# Update `{"show":true,"p":{}}`
```html
<main>
  <em>
    a
  </em>
</main>
```
## Change
```
INSERT: main > em
```

# Update `{"show":true,"p":{"value":{}}}`
```html
<main>
  <b>
    boom
  </b>
</main>
```
## Change
```
INSERT: main > i
REMOVE: main > em
REMOVE: main > i
INSERT: main > b
```

# Update `{"show":true,"p":{}}`
```html
<main>
  <em>
    c
  </em>
</main>
```
## Change
```
REMOVE: main > b
INSERT: main > em
```
