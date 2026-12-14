# Render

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
INSERT: span::text("done")
```

# Update
```js
assert.equal(d.body.dataset.mode, "ready");
```
