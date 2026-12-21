# Render `{"fail":false,"label":"a","big":true}`
```html
<p>
  ok
</p>
```

# Update `{"fail":true,"label":"b","big":true}`
```html
<b>
  SHOWN_message
</b>
<em>
  b
</em>
<i>
  b!
</i>
```
## Change
```
REMOVE: p
INSERT: b, em, i
```

# Update `{"fail":true,"label":"c","big":false}`
```html
<b>
  SHOWN_message
</b>
<b>
  c
</b>
<i>
  c?
</i>
```
## Change
```
REMOVE: b
REMOVE: em
REMOVE: i
INSERT: b:nth-of-type(1), b:nth-of-type(2), i
```

# Update `{"fail":true,"label":"d","big":false}`
```html
<b>
  SHOWN_message
</b>
<b>
  d
</b>
<i>
  d?
</i>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: i
INSERT: b:nth-of-type(1), b:nth-of-type(2), i
```
