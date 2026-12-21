# Render `{"on":false,"note":"a"}`
```html
<div>
  <b>
    a
  </b>
</div>
```

# Update `{"on":true,"note":"b"}`
```html
<button>
  dismiss
</button>
<b>
  b
</b>
```
## Change
```
REMOVE: div
INSERT: button
INSERT: b
UPDATE: b::text " " => "b"
```

# Update `{"on":true,"note":"c"}`
```html
<button>
  dismiss
</button>
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  dismiss
</button>
```
## Change
```
REMOVE: b
```
