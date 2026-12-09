# Render `{"page":0}`
```html
<main>
  <button
    class="a"
  >
    a:0
  </button>
</main>
```

# Update `{"page":1}`
```html
<main>
  <button
    class="b"
  >
    b:0
  </button>
</main>
```
## Change
```
REMOVE: main > button
REMOVE: main > link
INSERT: .b
```

# Update `{"page":0}`
```html
<main>
  <button
    class="a"
  >
    a:0
  </button>
</main>
```
## Change
```
REMOVE: main > button
INSERT: .a
```
