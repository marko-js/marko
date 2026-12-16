# Render
```html
<div
  class="extra"
  id="footer"
/>
```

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
UPDATE: ::text " " => "ready"
```

# Update
```js
assert.equal(d.getElementById("footer").className, "extra");
```
