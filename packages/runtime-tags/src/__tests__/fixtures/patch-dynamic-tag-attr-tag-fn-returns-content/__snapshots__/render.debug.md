# Render `{"wide":false,"note":"a"}`
```html
<i>
  row
</i>
```

# Update `{"wide":true,"note":"b"}`
```html
<button>
  row
</button>
```
## Change
```
REMOVE: i
INSERT: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  row
</button>
<b>
  b
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "b"
```

# Update `{"wide":true,"note":"c"}`
```html
<button>
  row
</button>
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  row
</button>
```
## Change
```
REMOVE: b
```

# Update `{"wide":true,"note":"d"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  row
</button>
<b>
  d
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "d"
```
