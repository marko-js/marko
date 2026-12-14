# Render `{"n":2,"show":true,"$global":{"label":"a","serializedGlobals":["label"]}}`
```html
<p>
  ok
</p>
```

# Update `{"n":2,"show":true,"late":true,"$global":{"label":"b","serializedGlobals":["label"]}}`
```html
<b>
  late
</b>
<em>
  0:b
</em>
<i>
  b
</i>
<i>
  1:b
</i>
<u>
  b
</u>
<s>
  0:b
</s>
<s>
  1:b
</s>
```
## Change
```
REMOVE: p
INSERT: b, em, i:nth-of-type(1), i:nth-of-type(2), u, s:nth-of-type(1), s:nth-of-type(2)
```

# Update `{"n":2,"show":true,"late":true,"$global":{"label":"c","serializedGlobals":["label"]}}`
```html
<b>
  late
</b>
<em>
  0:c
</em>
<i>
  c
</i>
<i>
  1:c
</i>
<u>
  c
</u>
<s>
  0:c
</s>
<s>
  1:c
</s>
```
## Change
```
REMOVE: b
REMOVE: em
REMOVE: i
REMOVE: i
REMOVE: s
REMOVE: s
REMOVE: u
INSERT: b, em, i:nth-of-type(1), i:nth-of-type(2), u, s:nth-of-type(1), s:nth-of-type(2)
```
