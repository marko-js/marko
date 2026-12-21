# Render `{"$global":{"fail":false,"promise":{"value":"x"}}}`
```html
<main>
  <button>
    loading 0
  </button>
</main>
```

# Update `{"$global":{"fail":true}}`
```html
<main>
  <s>
    caught
  </s>
</main>
```
## Change
```
REMOVE: main > button
INSERT: main > s
```

# Update
```html
<main>
  <s>
    caught
  </s>
</main>
```
## Change
```
INSERT: t > em::text("x")
```
