# Render `{"tag":"p","text":"a"}`
```html
<p>
  <b>
    a
  </b>
</p>
```

# Update `{"tag":"p","text":"b","long":true}`
```html
<p>
  <i>
    b
  </i>
</p>
```
## Change
```
REMOVE: p > b
INSERT: p > i
UPDATE: p > i::text " " => "b"
```

# Update `{"tag":"p","text":""}`
```html
<p />
```
## Change
```
REMOVE: p > i
```

# Update `{"tag":"p","text":"c"}`
```html
<p>
  <b>
    c
  </b>
</p>
```
## Change
```
INSERT: p > b
UPDATE: p > b::text " " => "c"
```

# Update `{"tag":"div","text":"d","long":true}`
```html
<div>
  <i>
    d
  </i>
</div>
```
## Change
```
REMOVE: p
INSERT: div
UPDATE: div > i::text " " => "d"
```
