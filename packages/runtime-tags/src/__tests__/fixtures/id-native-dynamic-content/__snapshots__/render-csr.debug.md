# Render `{"items":[{"key":"a","on":true},{"key":"b","on":false}]}`
```html
<p>
  <label
    for="cM_0"
  >
    body
  </label>
  <input
    id="cM_0"
  />
</p>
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
```

# Update checkIds

# Update `{"items":[{"key":"b","on":false},{"key":"c","on":true}]}`
```html
<div>
  <label
    for="cM_2"
  >
    body
  </label>
  <input
    id="cM_2"
  />
</div>
<p>
  <label
    for="cM_3"
  >
    body
  </label>
  <input
    id="cM_3"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: p
INSERT: div
INSERT: div > label, #cM_2
INSERT: p
INSERT: p > label, #cM_3
```

# Update checkIds

# Update `{"items":[{"key":"c","on":true}]}`
```html
<p>
  <label
    for="cM_4"
  >
    body
  </label>
  <input
    id="cM_4"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: p
INSERT: p
INSERT: p > label, #cM_4
```

# Update checkIds
