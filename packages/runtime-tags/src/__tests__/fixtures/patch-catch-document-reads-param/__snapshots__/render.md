# Render `{"error":{},"label":"a"}`
```html
<b>
  SHOWN_one a
</b>
```

# Update `{"error":{},"label":"b"}`
```html
<b>
  SHOWN_two b
</b>
```
## Change
```
REMOVE: b
INSERT: b
```

# Update `{"label":"c"}`
```html
<p>
  ok
</p>
```
## Change
```
REMOVE: b
INSERT: p
UPDATE: p::text " " => "ok"
```
