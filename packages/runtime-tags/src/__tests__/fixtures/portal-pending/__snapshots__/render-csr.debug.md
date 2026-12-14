# Render

# Update
## Change
```
UPDATE: body[data-mode] null => "loading"
```

# Update
```html
<span>
  done
</span>
```
## Change
```
UPDATE: body[data-mode] "loading" => "ready"
UPDATE: body[data-mode] null => "ready"
INSERT: span
```

# Update
```js
assert.equal(d.body.dataset.mode, "ready");
```
