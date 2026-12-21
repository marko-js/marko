# Render `{"on":false,"note":"a"}`
```html
<p>
  none
</p>
```

# Update `{"on":true,"note":"b"}`
```html
<button>
  open
</button>
```
## Change
```
REMOVE: p
INSERT: button
```

# Update `{"on":true,"note":"c"}`
```html
<button>
  open
</button>
```
## Change
```
REMOVE: button
INSERT: button
```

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
