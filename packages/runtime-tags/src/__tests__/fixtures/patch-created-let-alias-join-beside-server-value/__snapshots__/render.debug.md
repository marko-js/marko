# Render `{"show":false,"a":"A","b":"-","o":{"k":"k","v":true}}`

# Update `{"show":true,"a":"A","b":"-","o":{"k":"k","v":true}}`
```html
<b>
  k-A
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "k-A"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  K-A
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "k-A" => "K-A"
```

# Update `{"show":true,"a":"B","b":"+","o":{"k":"j","v":true}}`
```html
<b>
  K+B
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "K-A" => "K+B"
```

# Update `{"show":false,"a":"B","b":"+","o":{"k":"j","v":true}}`
## Change
```
REMOVE: b
REMOVE: button
```

# Update `{"show":true,"a":"C","b":"/","o":{"k":"l","v":true}}`
```html
<b>
  l/C
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "l/C"
```
