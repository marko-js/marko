# Render `{"message":"x","boom":true}`
```html
<main>
  <b>
    boom
  </b>
</main>
```

# Update `{"message":"y","boom":true}`
```html
<main>
  <b>
    boom
  </b>
</main>
```
## Change
```
REMOVE: main > b
INSERT: main > b
```

# Update `{"message":"ok"}`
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
UPDATE: main > em::text "" => "ok"
```
