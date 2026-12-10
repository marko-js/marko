# Render `{"label":"a"}`
```html
<p>
  a
</p>
```

# Update `{"label":"b"}`
```html
<p>
  a
</p>
```
## Change
```
REMOVE: #document > html > head > title::text("a")
INSERT: #document > html > head > title::text("b")
UPDATE: body[data-label] "a" => "b"
```
