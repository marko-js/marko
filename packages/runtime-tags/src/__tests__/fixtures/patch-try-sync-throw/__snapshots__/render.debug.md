# Render `{"message":"ok"}`
```html
<main>
  <em>
    ok
  </em>
  <button>
    0
  </button>
</main>
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <em>
    ok
  </em>
  <button>
    1
  </button>
</main>
```
## Change
```
UPDATE: main > button::text "0" => "1"
```

# Update `{"message":"x","boom":true}`
```html
<main>
  <b>
    boom
  </b>
  <button>
    1
  </button>
</main>
```
## Change
```
REMOVE: main > em
INSERT: main > b
```

# Update
```js
document.querySelector("button").click();
```
```html
<main>
  <b>
    boom
  </b>
  <button>
    2
  </button>
</main>
```
## Change
```
UPDATE: main > button::text "1" => "2"
```

# Update `{"message":"back"}`
## Console
```
ERROR Error: The page needs the document to restore a caught `<try>` body.
```

## Patch rejected (navigate)
