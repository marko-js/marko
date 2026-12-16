# Render

# Update
```html
ready
<div
  class="extra"
  id="footer"
/>
```
## Change
```
INSERT: ::text("ready")
INSERT: #footer
UPDATE: #footer[class] null => "extra"
```

# Update
```js
assert.equal(d.getElementById("footer").className, "extra");
```
