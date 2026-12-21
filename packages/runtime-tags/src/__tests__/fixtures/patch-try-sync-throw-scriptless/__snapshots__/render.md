# Render `{"message":"ok"}`
```html
<main>
  <em>
    ok
  </em>
</main>
```

# Update `{"message":"x","boom":true}`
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

# Update `{"message":"back"}`
```html
<main>
  <em>
    back
  </em>
</main>
```
## Change
```
REMOVE: main > b
INSERT: main > em
UPDATE: main > em::text "" => "back"
```
