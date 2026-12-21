# Render `{"show":false,"start":true}`

# Update `{"show":true,"start":true}`
```html
<b>
  12
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "12"
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"show":true,"start":false}`

# Update `{"show":false,"start":false}`
## Change
```
REMOVE: b
REMOVE: button
```

# Update `{"show":true,"start":false}`
```html
<b>
  11
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "11"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  12
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "11" => "12"
```
