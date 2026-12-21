# Render `{"on":true,"title":"a","note":"a"}`
```html
<button>
  toggle
</button>
```

# Update `{"on":true,"title":"b","note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  b
</b>
```
## Change
```
INSERT: #document > html > head > title
INSERT: #document > html > head > title::text("b")
INSERT: b
UPDATE: b::text " " => "b"
```

# Update `{"on":true,"title":"b","note":"c"}`
```html
<button>
  toggle
</button>
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```
