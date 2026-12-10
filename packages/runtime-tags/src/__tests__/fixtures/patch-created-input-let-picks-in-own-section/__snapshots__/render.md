# Render `{"show":true,"start":true}`
```html
<b>
  two
</b>
<i>
  12
</i>
<button>
  flip
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  one
</b>
<i>
  11
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "two" => "one"
UPDATE: i::text "12" => "11"
```

# Update assertPicked

# Update `{"show":false,"start":true}`
## Change
```
REMOVE: b
REMOVE: button
REMOVE: i
```

# Update `{"show":true,"start":true}`
```html
<b>
  two
</b>
<i>
  12
</i>
<button>
  flip
</button>
```
## Change
```
INSERT: b, i, button
UPDATE: b::text " " => "two"
UPDATE: i::text " " => "12"
```

# Update assertPicked

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  one
</b>
<i>
  11
</i>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "two" => "one"
UPDATE: i::text "12" => "11"
```

# Update assertPicked
