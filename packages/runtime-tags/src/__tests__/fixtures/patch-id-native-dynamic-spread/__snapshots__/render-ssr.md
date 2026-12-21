# Render `{"items":[{"key":"a","on":true},{"key":"b","on":false}]}`
```html
<p>
  <label
    for="sM_0TA"
  >
    body
  </label>
  <input
    id="sM_0TA"
  />
</p>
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
```

# Update `{"items":[{"key":"b","on":false},{"key":"c","on":true}]}`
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
<p>
  <label
    for="sM_1TA"
  >
    body
  </label>
  <input
    id="sM_1TA"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: p
INSERT: div
UPDATE: div > label[for] null => "sM_0TA"
UPDATE: #sM_0TA[id] null => "sM_0TA"
INSERT: p
UPDATE: p > label[for] null => "sM_1TA"
UPDATE: #sM_1TA[id] null => "sM_1TA"
```

# Update `{"items":[{"key":"c","on":true}]}`
```html
<p>
  <label
    for="sM_0TA"
  >
    body
  </label>
  <input
    id="sM_0TA"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: p
INSERT: p
UPDATE: p > label[for] null => "sM_0TA"
UPDATE: #sM_0TA[id] null => "sM_0TA"
```
