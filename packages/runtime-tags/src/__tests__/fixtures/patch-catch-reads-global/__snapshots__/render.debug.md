# Render `{"early":true,"$global":{"label":"g1","p":{},"serializedGlobals":["label","p"]}}`
```html
<b>
  g1 early
</b>
<i>
  x
</i>
<p>
  ok
</p>
```

# Update `{"early":true,"late":true,"$global":{"label":"g1","p":{},"serializedGlobals":["label","p"]}}`
```html
<b>
  g1 early
</b>
<i>
  x
</i>
<b>
  g1 late
</b>
<i>
  x
</i>
```
## Change
```
REMOVE: b
REMOVE: i
REMOVE: p
INSERT: b:nth-of-type(1)
INSERT: i:nth-of-type(1)
INSERT: b:nth-of-type(2)
INSERT: i:nth-of-type(2)
```
