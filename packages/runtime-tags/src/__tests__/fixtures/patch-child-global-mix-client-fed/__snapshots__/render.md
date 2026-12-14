# Render `{"$global":{"flag":"1","mark":"x","serializedGlobals":["flag","mark"]}}`
```html
<main>
  <p>
    01x
  </p>
  <button>
    0
  </button>
</main>
```

# Update `{"$global":{"flag":"1","mark":"w","serializedGlobals":["flag","mark"]}}`
```html
<main>
  <p>
    01w
  </p>
  <button>
    0
  </button>
</main>
```
## Change
```
UPDATE: main > p::text "01x" => "01w"
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <p>
    11w
  </p>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main > p::text "01w" => "11w"
UPDATE: main > button::text "0" => "1"
```

# Update `{"$global":{"flag":"1","mark":"y","serializedGlobals":["flag","mark"]}}`
```html
<main>
  <p>
    11y
  </p>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main > p::text "11w" => "11y"
```

# Update `{"$global":{"flag":"2","mark":"z","serializedGlobals":["flag","mark"]}}`
```html
<main>
  <p>
    12z
  </p>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main > p::text "11y" => "12z"
```
