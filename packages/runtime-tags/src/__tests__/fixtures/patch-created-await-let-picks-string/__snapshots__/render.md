# Render `{"show":false,"start":{}}`

# Update `{"show":true,"start":{}}`
```html
<b>
  two
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "two"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  one
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "two" => "one"
```

# Update `{"show":true,"start":{}}`

# Update `{"show":false,"start":{}}`
## Change
```
REMOVE: b
REMOVE: button
```

# Update `{"show":true,"start":{}}`
```html
<b>
  two
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "two"
```
