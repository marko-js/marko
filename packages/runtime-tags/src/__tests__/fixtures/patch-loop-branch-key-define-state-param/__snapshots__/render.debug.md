# Render `{"items":["a","b"]}`
```html
<b>
  a
</b>
<button>
  next
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  b
</b>
<button>
  next
</button>
```
## Change
```
REMOVE: b
INSERT: b
UPDATE: b::text " " => "b"
```

# Update `{"items":["c","d","e"]}`
```html
<b>
  d
</b>
<button>
  next
</button>
```
## Change
```
UPDATE: b::text "b" => "d"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  e
</b>
<button>
  next
</button>
```
## Change
```
REMOVE: b
INSERT: b
UPDATE: b::text " " => "e"
```
