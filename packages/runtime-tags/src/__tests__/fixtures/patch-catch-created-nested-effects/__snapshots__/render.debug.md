# Render `{"msg":"a","show":true,"items":[1],"v":1}`
```html
<p>
  a
</p>
```

# Update `{"fail":true,"msg":"b","show":true,"items":[1],"v":1}`
```html
<b>
  b
</b>
<i>
  10
</i>
<u>
  1
</u>
<div>
  <s>
    10
  </s>
</div>
```
## Change
```
REMOVE: p
INSERT: b, i, u, div
```
## Console
```
LOG "if" 1
LOG "for" 1 1
LOG "content" 1
LOG "catch" 1
```

# Update `{"fail":true,"msg":"c","show":true,"items":[1,2],"v":2}`
```html
<b>
  c
</b>
<i>
  20
</i>
<u>
  1
</u>
<u>
  2
</u>
<div>
  <s>
    20
  </s>
</div>
```
## Change
```
REMOVE: b
REMOVE: div
REMOVE: i
REMOVE: u
INSERT: b, i, u:nth-of-type(1), u:nth-of-type(2), div
```
## Console
```
LOG "if" 2
LOG "for" 1 2
LOG "for" 2 2
LOG "content" 2
LOG "catch" 2
```

# Update `{"msg":"d","show":true,"items":[1],"v":3}`
```html
<p>
  d
</p>
```
## Change
```
REMOVE: b
REMOVE: div
REMOVE: i
REMOVE: u
REMOVE: u
INSERT: p
UPDATE: p::text " " => "d"
```
