# Render `{"promise":{},"label":"a"}`
```html
<button>
  fail
</button>
<p>
  a:a
</p>
<b>
  a
</b>
```

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<button>
  fail
</button>
<b>
  a
</b>
```
## Change
```
REMOVE: p
```

# Update
```html
<button>
  fail
</button>
<em>
  caught
</em>
<b>
  a
</b>
```
## Change
```
INSERT: em
```

# Update `{"promise":{"value":{}},"label":"b"}`
```html
<button>
  fail
</button>
<em>
  caught
</em>
<b>
  b
</b>
```
## Change
```
REMOVE: em
INSERT: em
UPDATE: b::text "a" => "b"
```
