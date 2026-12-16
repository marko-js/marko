# Render
```html
<div
  class="early"
  id="early"
/>
```

# Update
```js
assert.equal(d.getElementById("early").className, "early");
```

# Update
```html
<div
  class="early"
  id="early"
/>
failed
```
## Change
```
INSERT: ::text("failed")
```

# Update
```html
<div
  class="early"
  id="early"
/>
failedlate
<div
  class="done"
  id="footer"
/>
```
## Change
```
INSERT: ::text("late")
INSERT: #footer
UPDATE: #footer[class] null => "done"
```

# Update
```js
assert.equal(d.getElementById("footer").className, "done");
```
