# Render `{"show":false,"start":true}`

# Update `{"show":true,"start":true}`
```html
<i>
  X
</i>
<b>
  Xtrue
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: i, b, button
UPDATE: i::text " " => "X"
UPDATE: b::text " " => "Xtrue"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: i::text "X" => "x"
UPDATE: b::text "Xtrue" => "xfalse"
```

# Update `{"show":true,"start":false}`

# Update `{"show":false,"start":false}`
## Change
```
REMOVE: b
REMOVE: button
REMOVE: i
```

# Update `{"show":true,"start":true}`
```html
<i>
  X
</i>
<b>
  Xtrue
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: i, b, button
UPDATE: i::text " " => "X"
UPDATE: b::text " " => "Xtrue"
```

# Update
```js
document.querySelector("button").click();
```
```html
<i>
  x
</i>
<b>
  xfalse
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: i::text "X" => "x"
UPDATE: b::text "Xtrue" => "xfalse"
```
