# Render `{"show":false}`

# Update `{"show":true,"error":{},"label":"a"}`
```html
<div>
  <span>
    SHOWN_message1 a
  </span>
</div>
```
## Change
```
INSERT: div
```

# Update `{"show":true,"error":{},"label":"b"}`
```html
<div>
  <span>
    SHOWN_message2 b
  </span>
</div>
```
## Change
```
REMOVE: div
INSERT: div
```

# Update `{"show":true,"label":"c"}`
```html
<p>
  ok
</p>
```
## Change
```
REMOVE: div
INSERT: p
UPDATE: p::text " " => "ok"
```
