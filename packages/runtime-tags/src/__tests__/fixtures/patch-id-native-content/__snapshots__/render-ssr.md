# Render `{"items":[{"key":"a","on":true},{"key":"b","on":false}]}`
```html
<div>
  <label
    for="sM_0TA"
  >
    body
  </label>
  <input
    id="sM_0TA"
  />
</div>
<div>
  <label
    for="sM_1TA"
  >
    body
  </label>
  <input
    id="sM_1TA"
  />
</div>
<section>
  <label
    for="sM_0UA"
  >
    body
  </label>
  <input
    id="sM_0UA"
  />
</section>
<section>
  <label
    for="sM_1UA"
  >
    body
  </label>
  <input
    id="sM_1UA"
  />
</section>
```

# Update checkIds

# Update `{"items":[{"key":"b","on":true},{"key":"c","on":false}]}`

# Update checkIds

# Update `{"items":[{"key":"c","on":true}]}`
```html
<div>
  <label
    for="sM_0TA"
  >
    body
  </label>
  <input
    id="sM_0TA"
  />
</div>
<section>
  <label
    for="sM_0UA"
  >
    body
  </label>
  <input
    id="sM_0UA"
  />
</section>
```
## Change
```
REMOVE: div
REMOVE: section
```

# Update checkIds
