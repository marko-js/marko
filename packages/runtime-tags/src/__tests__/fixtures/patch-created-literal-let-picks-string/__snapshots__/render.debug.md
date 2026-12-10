# Render `{"show":false}`

# Update `{"show":true}`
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

# Update `{"show":true}`

# Update `{"show":false}`
## Change
```
REMOVE: b
REMOVE: button
```

# Update `{"show":true}`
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
