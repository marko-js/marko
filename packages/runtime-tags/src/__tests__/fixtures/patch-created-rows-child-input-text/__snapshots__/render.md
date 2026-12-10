# Render `{"items":[]}`

# Update watchDocument

# Update `{"items":[{"id":"a","text":"A"}]}`
```html
<p>
  A
</p>
```
## Change
```
INSERT: p
```

# Update connectedWithText

# Update watchDocument

# Update `{"items":[{"id":"b","text":"B"},{"id":"a","text":"A"}]}`
```html
<p>
  B
</p>
<p>
  A
</p>
```
## Change
```
INSERT: p:nth-of-type(1)
```

# Update connectedWithText

# Update watchDocument

# Update `{"items":[{"id":"a","text":"A"},{"id":"c","text":"C"}]}`
```html
<p>
  A
</p>
<p>
  C
</p>
```
## Change
```
REMOVE: p
INSERT: p:nth-of-type(2)
```

# Update connectedWithText
