# Render `{"rows":[{"id":"a","a":"A","o":{"k":"k","v":true}}]}`
```html
<b>
  kA
</b>
<button>
  flip
</button>
```

# Update `{"rows":[{"id":"a","a":"A","o":{"k":"k","v":true}},{"id":"b","a":"B","o":{"k":"l","v":true}},{"id":"c","a":"C","o":{"k":"m","v":false}}]}`
```html
<b>
  kA
</b>
<button>
  flip
</button>
<b>
  lB
</b>
<button>
  flip
</button>
<b>
  xC
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "lB"
INSERT: button:nth-of-type(2)
INSERT: b:nth-of-type(3)
UPDATE: b:nth-of-type(3)::text " " => "xC"
INSERT: button:nth-of-type(3)
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<b>
  xA
</b>
<button>
  flip
</button>
<b>
  lB
</b>
<button>
  flip
</button>
<b>
  xC
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b:nth-of-type(1)::text "kA" => "xA"
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<b>
  xA
</b>
<button>
  flip
</button>
<b>
  xB
</b>
<button>
  flip
</button>
<b>
  xC
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b:nth-of-type(2)::text "lB" => "xB"
```

# Update `{"rows":[{"id":"a","a":"D","o":{"k":"z","v":true}},{"id":"b","a":"E","o":{"k":"z","v":true}},{"id":"c","a":"F","o":{"k":"z","v":true}}]}`
```html
<b>
  xD
</b>
<button>
  flip
</button>
<b>
  xE
</b>
<button>
  flip
</button>
<b>
  xF
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b:nth-of-type(1)::text "xA" => "xD"
UPDATE: b:nth-of-type(2)::text "xB" => "xE"
UPDATE: b:nth-of-type(3)::text "xC" => "xF"
```

# Update `{"rows":[{"id":"c","a":"F","o":{"k":"z","v":true}},{"id":"d","a":"G","o":{"k":"n","v":true}}]}`
```html
<b>
  xF
</b>
<button>
  flip
</button>
<b>
  nG
</b>
<button>
  flip
</button>
```
## Change
```
REMOVE: b
REMOVE: b
REMOVE: button
REMOVE: button
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text " " => "nG"
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll("button")[row].click();
```
```html
<b>
  xF
</b>
<button>
  flip
</button>
<b>
  xG
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b:nth-of-type(2)::text "nG" => "xG"
```
