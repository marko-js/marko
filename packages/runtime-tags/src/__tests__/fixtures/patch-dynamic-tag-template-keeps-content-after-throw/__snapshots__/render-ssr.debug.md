# Render `{"on":false,"broken":"SECRET_a","kept":"a"}`
```html
<p>
  none
</p>
```

# Update `{"on":true,"broken":"SECRET_b","kept":"b"}`
```html
failed
<button>
  open
</button>
```
## Change
```
REMOVE: p
INSERT: ::text("failed")
INSERT: button
```

# Update `{"on":true,"broken":"SECRET_c","kept":"c"}`
```html
failed
<button>
  open
</button>
```
## Change
```
REMOVE: ::text("failed")
INSERT: ::text("failed")
```

# Update
```js
document.querySelector("button").click();
```
```html
failed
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
