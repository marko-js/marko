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

# Update `{"early":true,"late":true,"$global":{"label":"g2","p":{},"serializedGlobals":["label","p"]}}`
```html
<b>
  g2 early
</b>
<i>
  y
</i>
<b>
  g2 late
</b>
<i>
  y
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

# Update `{"early":true,"late":true,"$global":{"label":"g3","p":{},"serializedGlobals":["label","p"]}}`
```html
<b>
  g3 early
</b>
<i>
  z
</i>
<b>
  g3 late
</b>
<i>
  z
</i>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: i
REMOVE: i
INSERT: b:nth-of-type(1)
INSERT: i:nth-of-type(1)
INSERT: b:nth-of-type(2)
INSERT: i:nth-of-type(2)
```
