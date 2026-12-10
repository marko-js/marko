# Render `{"promise":{},"label":"a"}`
```html
<button>
  hang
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
  hang
</button>
<b>
  a
</b>
```
## Change
```
REMOVE: p
```

# Update `{"promise":{"value":{}},"label":"b"}`
```html
<button>
  hang
</button>
<b>
  b
</b>
```
## Change
```
UPDATE: b::text "a" => "b"
```

## Patch rejected (navigate)
