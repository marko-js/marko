# Render `{"show":false,"a":"A","o":{}}`

# Update `{"show":true,"a":"A","o":{}}`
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

# Update `{"show":true,"a":"B","o":{}}`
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

# Update `{"show":false,"a":"B","o":{}}`
## Change
```
REMOVE: b
REMOVE: button
```

# Update `{"show":true,"a":"C","o":{}}`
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
