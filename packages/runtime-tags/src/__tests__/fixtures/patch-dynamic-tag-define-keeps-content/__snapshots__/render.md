# Render `{"on":true,"note":"a"}`
```html
<button>
  toggle
</button>
```

# Update `{"on":true,"note":"b"}`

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
INSERT: b
UPDATE: b::text " " => "b"
```

# Update `{"on":true,"note":"c"}`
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

# Update `{"on":false,"note":"d"}`
```html
<div>
  <b>
    d
  </b>
</div>
```
## Change
```
REMOVE: b
REMOVE: button
INSERT: div
UPDATE: div > b::text " " => "d"
```
