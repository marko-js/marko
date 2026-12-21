# Render `{"items":[{"key":"a","on":true},{"key":"b","on":false}]}`
```html
<p>
  <label
    for="sM_-0-text0_0-uid"
  >
    body
  </label>
  <input
    id="sM_-0-text0_0-uid"
  />
</p>
<div>
  <label
    for="sM_-1-text0_0-uid"
  >
    body
  </label>
  <input
    id="sM_-1-text0_0-uid"
  />
</div>
```

# Update `{"items":[{"key":"b","on":false},{"key":"c","on":true}]}`
```html
<div>
  <label
    for="sM_-0-text0_0-uid"
  >
    body
  </label>
  <input
    id="sM_-0-text0_0-uid"
  />
</div>
<p>
  <label
    for="sM_-1-text0_0-uid"
  >
    body
  </label>
  <input
    id="sM_-1-text0_0-uid"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: p
INSERT: div
UPDATE: div > label[for] null => "sM_-0-text0_0-uid"
UPDATE: #sM_-0-text0_0-uid[id] null => "sM_-0-text0_0-uid"
INSERT: p
UPDATE: p > label[for] null => "sM_-1-text0_0-uid"
UPDATE: #sM_-1-text0_0-uid[id] null => "sM_-1-text0_0-uid"
```

# Update `{"items":[{"key":"c","on":true}]}`
```html
<p>
  <label
    for="sM_-0-text0_0-uid"
  >
    body
  </label>
  <input
    id="sM_-0-text0_0-uid"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: p
INSERT: p
UPDATE: p > label[for] null => "sM_-0-text0_0-uid"
UPDATE: #sM_-0-text0_0-uid[id] null => "sM_-0-text0_0-uid"
```
