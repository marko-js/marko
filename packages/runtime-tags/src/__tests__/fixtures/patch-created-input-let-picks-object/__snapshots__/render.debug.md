# Render `{"show":false,"start":true}`

# Update `{"show":true,"start":true}`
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
  one
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "one"
```

# Update
```js
document.querySelector("button").click();
```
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
UPDATE: b::text "one" => "two"
```
