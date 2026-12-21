# Render
```html
<p>
  plain
</p>
```

# Update `{"keep":true,"note":{"value":"b"}}`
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
  <i>
    Note
  </i>
  b
</b>
<i>
  Note
</i>
```
## Change
```
INSERT: b
UPDATE: b > i::text " " => "Note"
INSERT: b::text("b")
UPDATE: b::text " " => "b"
INSERT: i
UPDATE: i::text " " => "Note"
```
