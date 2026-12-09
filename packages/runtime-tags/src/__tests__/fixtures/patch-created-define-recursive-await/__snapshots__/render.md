# Render `{"show":false,"item":{"label":"a","next":{"value":{"label":"b","next":{"value":{}}}}}}`

# Update `{"show":true,"item":{"label":"a","next":{"value":{"label":"b","next":{"value":{}}}}}}`
```html
<em>
  a
</em>
<em>
  b
</em>
.
<b>
  a
</b>
<b>
  b
</b>
.
```
## Change
```
INSERT: em:nth-of-type(1), b:nth-of-type(1)
INSERT: em:nth-of-type(2), ::text(".")
INSERT: b:nth-of-type(2), ::text(".")
```
