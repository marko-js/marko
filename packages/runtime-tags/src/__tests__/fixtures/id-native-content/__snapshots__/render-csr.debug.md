# Render `{"items":[{"key":"a","on":true},{"key":"b","on":false}]}`
```html
<div>
  <label
    for="cM_0"
  >
    body
  </label>
  <input
    id="cM_0"
  />
</div>
<div>
  <label
    for="cM_1"
  >
    body
  </label>
  <input
    id="cM_1"
  />
</div>
<section>
  <label
    for="cM_2"
  >
    body
  </label>
  <input
    id="cM_2"
  />
</section>
<section>
  <label
    for="cM_3"
  >
    body
  </label>
  <input
    id="cM_3"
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
    for="cM_0"
  >
    body
  </label>
  <input
    id="cM_0"
  />
</div>
<section>
  <label
    for="cM_2"
  >
    body
  </label>
  <input
    id="cM_2"
  />
</section>
```
## Change
```
REMOVE: div
REMOVE: section
```

# Update checkIds
