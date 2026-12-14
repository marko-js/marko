# Render `{"flag":false,"outer":{"value":"hi"}}`
```html
<button>
  0
</button>
<main>
  <p>
    loading
  </p>
</main>
```

# Update `{"flag":true,"outer":{"value":"hi"}}`
```html
<button>
  0
</button>
<main
  data-ph="1"
>
  <p>
    loading
  </p>
  <b>
    ph
  </b>
</main>
```
## Change
```
UPDATE: main[data-ph] null => "1"
INSERT: main > b
```

# Update assertEffectRan

# Update
```html
<button>
  0
</button>
<main
  data-ph="1"
>
  <em>
    hi
  </em>
</main>
```
## Change
```
REMOVE: main > b
REMOVE: main > p
INSERT: main > em
INSERT: main > em::text("hi")
```
