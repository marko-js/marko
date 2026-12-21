# Render `{"$global":{"label":"g1"}}`
```html
<p>
  ok
</p>
<p>
  ok
</p>
<p>
  ok
</p>
<p>
  ok
</p>
```

# Update `{"fail":true,"$global":{"label":"g2"}}`
```html
<i>
  g2
</i>
<s>
  g2
</s>
<b>
  g2
</b>
<i>
  g2
</i>
```
## Change
```
REMOVE: p
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: i:nth-of-type(1)
INSERT: s
INSERT: b
INSERT: i:nth-of-type(2)
```
