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

## Patch rejected (navigate)
