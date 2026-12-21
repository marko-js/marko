# Render `{"note":"a"}`
```html
<section>
  <button>
    toggle
  </button>
</section>
```

# Update `{"note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<section>
  <button>
    toggle
  </button>
  <b>
    Note: b
  </b>
</section>
```
## Change
```
INSERT: section > b
UPDATE: section > b::text@0 "" => "Note"
UPDATE: section > b::text@6 "" => "b"
```

# Update `{"note":"c"}`
```html
<section>
  <button>
    toggle
  </button>
  <b>
    Note: c
  </b>
</section>
```
## Change
```
UPDATE: section > b::text@6 "b" => "c"
```
