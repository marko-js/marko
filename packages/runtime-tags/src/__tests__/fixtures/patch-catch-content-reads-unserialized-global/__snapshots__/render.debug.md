# Render `{"$global":{"label":"g1"}}`
```html
<p>
  ok
</p>
```

# Update `{"fail":true,"$global":{"label":"g2"}}`
```html
<em>
  g2
</em>
<b>
  g2
</b>
```
## Change
```
REMOVE: p
INSERT: em, b
```
