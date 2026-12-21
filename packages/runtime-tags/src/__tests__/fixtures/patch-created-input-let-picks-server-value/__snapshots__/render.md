# Render `{"show":false,"start":true,"a":"one","b":"two"}`

# Update `{"show":true,"start":true,"a":"one","b":"two"}`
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

# Update `{"show":true,"start":false,"a":"one","b":"two"}`

# Update `{"show":false,"start":false,"a":"one","b":"two"}`
## Change
```
REMOVE: b
REMOVE: button
```

# Update `{"show":true,"start":false,"a":"one","b":"two"}`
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
