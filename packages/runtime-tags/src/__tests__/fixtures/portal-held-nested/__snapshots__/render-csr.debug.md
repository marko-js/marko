# Render

# Update
```html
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
INSERT: p
UPDATE: p::text " " => "early"
INSERT: em
```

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
INSERT: span
UPDATE: span::text " " => "late"
```

# Update
```js
assert.equal(body.dataset.phase, "early");
assert.equal(body.querySelector("p + em").textContent, "nested");
```
