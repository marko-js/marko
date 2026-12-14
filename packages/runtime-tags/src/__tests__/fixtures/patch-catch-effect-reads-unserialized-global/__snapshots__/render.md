# Render `{"$global":{"label":"g1"}}`
```html
<p>
  ok
</p>
```

# Update `{"fail":true,"$global":{"label":"g2"}}`
```html
<b
  title="undefined"
>
  caught
</b>
```
## Change
```
REMOVE: p
INSERT: b
UPDATE: b[title] null => "undefined"
```
