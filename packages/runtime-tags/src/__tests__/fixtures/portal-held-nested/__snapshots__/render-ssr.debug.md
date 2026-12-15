# Render

# Update
```html
<span>
  late
</span>
<p>
  early
</p>
<em>
  nested
</em>
```
## Change
```
UPDATE: body[data-phase] null => "early"
INSERT: span
INSERT: span::text("late")
INSERT: p
INSERT: p::text("early")
INSERT: em
INSERT: em::text("nested")
```

# Update
```js
assert.equal(body.dataset.phase, "early");
assert.equal(body.querySelector("p + em").textContent, "nested");
```
