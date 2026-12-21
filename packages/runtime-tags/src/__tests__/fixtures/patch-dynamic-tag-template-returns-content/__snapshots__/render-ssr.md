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
  open
</button>
```
## Change
```
REMOVE: div
INSERT: button
```

# Update `{"on":true,"note":"c"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  open
</button>
<b>
  c
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "c"
```
