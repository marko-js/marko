# Render `{"show":false,"start":true,"o":"o"}`

# Update `{"show":true,"start":true,"o":"o"}`
```html
<b>
  Xo
</b>
<i>
  Xtrue
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: b, i, button
UPDATE: b::text " " => "Xo"
UPDATE: i::text " " => "Xtrue"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  xP
</b>
<i>
  xfalse
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "Xo" => "xP"
UPDATE: i::text "Xtrue" => "xfalse"
```

# Update `{"show":true,"start":false,"o":"p"}`

# Update `{"show":false,"start":false,"o":"p"}`
## Change
```
REMOVE: b
REMOVE: button
REMOVE: i
```

# Update `{"show":true,"start":true,"o":"q"}`
```html
<b>
  Xq
</b>
<i>
  Xtrue
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: b, i, button
UPDATE: b::text " " => "Xq"
UPDATE: i::text " " => "Xtrue"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  xP
</b>
<i>
  xfalse
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "Xq" => "xP"
UPDATE: i::text "Xtrue" => "xfalse"
```
