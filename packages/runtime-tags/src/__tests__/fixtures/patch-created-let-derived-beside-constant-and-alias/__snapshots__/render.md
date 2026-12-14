# Render `{"show":false,"start":true}`

# Update `{"show":true,"start":true}`
```html
<b>
  two!
</b>
<i>
  twotrue
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: b, i, button
UPDATE: b::text " " => "two!"
UPDATE: i::text " " => "twotrue"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  one!
</b>
<i>
  onefalse
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "two!" => "one!"
UPDATE: i::text "twotrue" => "onefalse"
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
<b>
  two!
</b>
<i>
  twotrue
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: b, i, button
UPDATE: b::text " " => "two!"
UPDATE: i::text " " => "twotrue"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  one!
</b>
<i>
  onefalse
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "two!" => "one!"
UPDATE: i::text "twotrue" => "onefalse"
```
