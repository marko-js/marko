# Render `{"message":"a"}`
```html
<main>
  <em>
    a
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
  <b>
    boom a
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
UPDATE: main > b::text@5 "" => "a"
UPDATE: main > button::text "0" => "1"
```

# Update `{"message":"b"}`
## Console
```
ERROR Error: The page needs the document to restore a caught `<try>` body.
```

## Patch rejected (navigate)
