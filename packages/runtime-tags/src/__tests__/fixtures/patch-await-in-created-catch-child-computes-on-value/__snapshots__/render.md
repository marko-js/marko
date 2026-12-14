# Render `{"promise":{},"label":"L"}`
```html
<p>
  L
</p>
```

# Update `{"promise":{},"label":"M","fail":true}`
```html
<i>
  M
</i>
<span>
  B
</span>
<b>
  M
</b>
```
## Change
```
REMOVE: p
INSERT: i
INSERT: span, b
```
