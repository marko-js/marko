# Render `{"boom":false}`
```html
<main>
  <em>
    ok
  </em>
</main>
```

# Update `{"boom":true}`
```html
<main>
  <b>
    boom
  </b>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > b
```

# Update `{"boom":false}`
```html
<main>
  <em>
    ok
  </em>
</main>
```
## Change
```
REMOVE: main > b
INSERT: main > em
```
