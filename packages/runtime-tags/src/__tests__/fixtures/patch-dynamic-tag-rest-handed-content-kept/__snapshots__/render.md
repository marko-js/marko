# Render `{"label":"a"}`
```html
<button>
  toggle
</button>
```

# Update `{"label":"b"}`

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

# Update `{"label":"c"}`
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

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: b
```

# Update `{"label":"d"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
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
