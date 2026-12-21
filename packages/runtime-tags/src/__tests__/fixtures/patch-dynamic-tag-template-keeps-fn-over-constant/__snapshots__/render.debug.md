# Render `{"card":true,"unit":"kg"}`
```html
<button>
  toggle
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  Kilos
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "Kilos"
```

# Update `{"card":true,"unit":"lb"}`
```html
<button>
  toggle
</button>
<b>
  Pounds
</b>
```
## Change
```
UPDATE: b::text "Kilos" => "Pounds"
```

# Update `{"card":false}`
```html
<p>
  note
</p>
```
## Change
```
REMOVE: b
REMOVE: button
INSERT: p
```

# Update `{"card":true,"unit":"kg"}`
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: p
INSERT: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  Kilos
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "Kilos"
```
