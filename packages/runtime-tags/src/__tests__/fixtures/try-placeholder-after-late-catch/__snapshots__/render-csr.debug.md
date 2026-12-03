# Render `{"a":{"value":{}},"x":{"value":5},"c":{"value":6},"d":{"value":7}}`
```html
<main />
```

# Update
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
UPDATE: main > em::text " " => "boom"
```

# Update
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
INSERT: main > i
```

# Update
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
UPDATE: main > p::text " " => "6"
```
