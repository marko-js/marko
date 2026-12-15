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
<u>
  b
</u>
<i>
  b!
</i>
```
## Change
```
REMOVE: p
INSERT: b, em, u, i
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
REMOVE: u
INSERT: b:nth-of-type(1), b:nth-of-type(2), i
```

# Update `{"fail":true,"label":"d","big":true}`
```html
<b>
  SHOWN_message
</b>
<em>
  d
</em>
<u>
  d
</u>
<i>
  d!
</i>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: i
INSERT: b, em, u, i
```
