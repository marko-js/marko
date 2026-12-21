# Render `{"early":true,"label":"a","count":1}`
```html
<b>
  aearly
</b>
<i>
  a1
</i>
<p>
  ok
</p>
```

# Update `{"early":true,"late":true,"label":"a","count":1}`
```html
<b>
  aearly
</b>
<i>
  a1
</i>
<b>
  alate
</b>
<i>
  a1
</i>
```
## Change
```
REMOVE: b
REMOVE: i
REMOVE: p
INSERT: b:nth-of-type(1), i:nth-of-type(1)
INSERT: b:nth-of-type(2), i:nth-of-type(2)
```

# Update `{"early":true,"late":true,"label":"b","count":1}`
```html
<b>
  bearly
</b>
<i>
  b1
</i>
<b>
  blate
</b>
<i>
  b1
</i>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: i
REMOVE: i
INSERT: b:nth-of-type(1), i:nth-of-type(1)
INSERT: b:nth-of-type(2), i:nth-of-type(2)
```

# Update `{"early":true,"late":true,"label":"b","count":2}`
```html
<b>
  bearly
</b>
<i>
  b2
</i>
<b>
  blate
</b>
<i>
  b2
</i>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: i
REMOVE: i
INSERT: b:nth-of-type(1), i:nth-of-type(1)
INSERT: b:nth-of-type(2), i:nth-of-type(2)
```
