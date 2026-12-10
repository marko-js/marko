# Render `{"show":true,"a":"x","b":1}`
```html
<output>
  -
</output>
<button>
  pick
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  x1
</output>
<button>
  pick
</button>
```
## Change
```
UPDATE: output::text "-" => "x1"
```

# Update `{"show":true,"a":"y","b":2}`

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  y2
</output>
<button>
  pick
</button>
```
## Change
```
UPDATE: output::text "x1" => "y2"
```

# Update `{"show":false,"a":"z","b":3}`
```html
<output>
  y2
</output>
```
## Change
```
REMOVE: button
```

# Update `{"show":true,"a":"w","b":4}`
```html
<output>
  y2
</output>
<button>
  pick
</button>
```
## Change
```
INSERT: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  w4
</output>
<button>
  pick
</button>
```
## Change
```
UPDATE: output::text "y2" => "w4"
```
