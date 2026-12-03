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
```
## Change
```
REMOVE: p
INSERT: b
UPDATE: b::text " " => "SHOWN_x"
```

# Update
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
INSERT: button
```
