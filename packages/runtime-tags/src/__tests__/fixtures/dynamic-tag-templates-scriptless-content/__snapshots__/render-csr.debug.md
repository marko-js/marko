# Render `{"tag":"div","bold":true,"label":"a"}`
```html
<div>
  <b>
    a
  </b>
</div>
```

# Update `{"tag":"div","bold":false,"label":"b"}`
```html
<div>
  <i>
    b
  </i>
</div>
```
## Change
```
REMOVE: div > b
INSERT: div > i
UPDATE: div > i::text " " => "b"
```
