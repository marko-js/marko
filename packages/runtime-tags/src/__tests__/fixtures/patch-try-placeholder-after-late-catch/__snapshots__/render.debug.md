# Render `{"a":{},"x":{},"c":{},"d":{}}`
```html
<main>
  <b>
    1
  </b>
  <p>
    3
  </p>
  <span>
    4
  </span>
</main>
```

# Update `{"a":{"value":{}},"x":{"value":5},"c":{"value":6},"d":{"value":7}}`
```html
<main />
```
## Change
```
REMOVE: main > b
REMOVE: main > p
REMOVE: main > span
```

# Update
```js

```

# Update `{"a":{"value":{}},"x":{"value":5},"c":{"value":6},"d":{"value":7}}`
```html
<main>
  <em>
    boom
  </em>
</main>
```
## Change
```
INSERT: main > em
```

# Update
```js

```

# Update `{"a":{"value":{}},"x":{"value":5},"c":{"value":6},"d":{"value":7}}`
```html
<main>
  <em>
    boom
  </em>
  <i>
    loading
  </i>
</main>
```
## Change
```
INSERT: main > p, main > span
REMOVE: main > p
REMOVE: main > span
INSERT: main > i
```

# Update
```js

```

# Update `{"a":{"value":{}},"x":{"value":5},"c":{"value":6},"d":{"value":7}}`
```html
<main>
  <em>
    boom
  </em>
  <span>
    7
  </span>
</main>
```
## Change
```
REMOVE: main > i
INSERT: main > span
```

# Update
```js

```

# Update `{"a":{"value":{}},"x":{"value":5},"c":{"value":6},"d":{"value":7}}`
```html
<main>
  <em>
    boom
  </em>
  <p>
    6
  </p>
  <span>
    7
  </span>
</main>
```
## Change
```
INSERT: main > p
```
