# Render `{"note":"a"}`
```html
<button>
  Note
</button>
```

# Update `{"note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Note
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
  Note
</button>
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```
