# Render `{"promise":{}}`
```html
<main>
  <span>
    a
  </span>
</main>
```

# Update `{"promise":{"value":"b"}}`
```html
<main>
  inner
</main>
```
## Change
```
REMOVE: main > span
INSERT: main::text("inner")
```

# Update
```js

```

# Update `{"promise":{"value":"b"}}`
```html
<main>
  <span>
    b
  </span>
</main>
```
## Change
```
REMOVE: main::text("inner")
INSERT: main > span
```
