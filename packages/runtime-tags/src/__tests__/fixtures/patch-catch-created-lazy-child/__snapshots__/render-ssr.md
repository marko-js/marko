# Render `{"label":"a"}`
```html
<p>
  ok
</p>
```

# Update `{"error":{},"label":"b"}`
```html
<b>
  SHOWN_x
</b>
<button>
  b:0
</button>
```
## Change
```
REMOVE: p
INSERT: b, button
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  SHOWN_x
</b>
<button>
  b:1
</button>
```
## Change
```
UPDATE: button::text@2 "0" => "1"
```

# Update `{"error":{},"label":"c"}`
```html
<b>
  SHOWN_y
</b>
<button>
  c:0
</button>
```
## Change
```
REMOVE: b
REMOVE: button
INSERT: b, button
```
