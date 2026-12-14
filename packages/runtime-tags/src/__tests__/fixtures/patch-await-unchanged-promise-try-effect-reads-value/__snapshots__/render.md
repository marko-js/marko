# Render `{"label":"a"}`
```html
<p>
  a
</p>
```

# Update
## Console
```
LOG "value" 1
LOG "label" 1 "a"
LOG "value" 1
LOG "label" 1 "a"
```

# Update `{"label":"b"}`
```html
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
```
## Console
```
LOG "label" 1 "b"
LOG "label" 1 "b"
```
