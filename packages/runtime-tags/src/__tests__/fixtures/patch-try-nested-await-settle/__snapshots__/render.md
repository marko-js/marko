# Render `{"a":{},"b":{}}`
```html
<main>
  <em>
    a1
  </em>
  <strong>
    b1
  </strong>
</main>
```

# Update `{"a":{"value":"a2"},"b":{"value":"b2"}}`
```html
<main>
  <i>
    loading
  </i>
</main>
```
## Change
```
REMOVE: main > em
REMOVE: main > strong
INSERT: main > i
```

# Update
```js

```

# Update `{"a":{"value":"a2"},"b":{"value":"b2"}}`

# Update
```js

```

# Update `{"a":{"value":"a2"},"b":{"value":"b2"}}`
```html
<main>
  <em>
    a2
  </em>
  <strong>
    b2
  </strong>
</main>
```
## Change
```
REMOVE: main > i
INSERT: main > em, main > strong
```
