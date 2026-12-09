# Render `{"a":{},"b":{}}`
```html
<main>
  <b>
    a1
  </b>
  <em>
    b1
  </em>
</main>
```

# Update `{"a":{"value":{}},"b":{"value":"b2"}}`
```html
<main>
  <i>
    loading
  </i>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > em
INSERT: main > i
```

# Update
```js

```

# Update `{"a":{"value":{}},"b":{"value":"b2"}}`

# Update
```js

```

# Update `{"a":{"value":{}},"b":{"value":"b2"}}`
```html
<main>
  <s>
    boom
  </s>
  <em>
    b2
  </em>
</main>
```
## Change
```
REMOVE: main > i
INSERT: main > s, main > em
```
