# Render `{"show":false,"a":"A","o":{"k":"k","v":true}}`

# Update `{"show":true,"a":"A","o":{"k":"k","v":true}}`
```html
<b>
  kA
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "kA"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  xA
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "kA" => "xA"
```

# Update `{"show":true,"a":"B","o":{"k":"j","v":true}}`
```html
<b>
  xB
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "xA" => "xB"
```

# Update `{"show":false,"a":"B","o":{"k":"j","v":true}}`
## Change
```
REMOVE: b
REMOVE: button
```

# Update `{"show":true,"a":"C","o":{"k":"l","v":true}}`
```html
<b>
  lC
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "lC"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  xC
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "lC" => "xC"
```
