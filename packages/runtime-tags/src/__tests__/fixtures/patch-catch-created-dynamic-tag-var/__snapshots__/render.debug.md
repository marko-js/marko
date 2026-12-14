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
REMOVE: em
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "c"
UPDATE: i::text "b!" => "c?"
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
UPDATE: b:nth-of-type(2)::text "c" => "d"
UPDATE: i::text "c?" => "d?"
```
