# Render `{"framed":true,"note":"a"}`
```html
<button>
  toggle
</button>
```

# Update `{"framed":true,"note":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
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

# Update `{"framed":true,"note":"c"}`
```html
<button>
  toggle
</button>
<b>
  c
</b>
```
## Change
```
UPDATE: b::text "b" => "c"
```

# Update `{"framed":false,"note":"d"}`
```html
<div>
  <b>
    d
  </b>
</div>
```
## Change
```
REMOVE: b
REMOVE: button
INSERT: div
INSERT: div > b
UPDATE: div > b::text " " => "d"
```

# Update `{"framed":true,"note":"e"}`
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: div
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
  e
</b>
```
## Change
```
INSERT: b
UPDATE: b::text " " => "e"
```
