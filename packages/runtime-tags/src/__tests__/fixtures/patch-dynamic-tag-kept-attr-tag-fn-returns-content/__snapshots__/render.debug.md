# Render `{"note":"a"}`
```html
<button>
  row
</button>
```

# Update `{"note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  row
</button>
<b>
  b
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "b"
```

# Update `{"note":"c"}`
```html
<button>
  row
</button>
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```
