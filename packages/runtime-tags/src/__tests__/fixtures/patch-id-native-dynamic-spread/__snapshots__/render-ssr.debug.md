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

# Update checkIds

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
INSERT: div > label, #sM_-0-text0_0-uid
UPDATE: div > label[for] "cM_0" => "sM_-0-text0_0-uid"
UPDATE: #sM_-0-text0_0-uid[id] "cM_0" => "sM_-0-text0_0-uid"
INSERT: p
INSERT: p > label, #sM_-1-text0_0-uid
UPDATE: p > label[for] "cM_1" => "sM_-1-text0_0-uid"
UPDATE: #sM_-1-text0_0-uid[id] "cM_1" => "sM_-1-text0_0-uid"
```

# Update checkIds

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
INSERT: p > label, #sM_-0-text0_0-uid
UPDATE: p > label[for] "cM_2" => "sM_-0-text0_0-uid"
UPDATE: #sM_-0-text0_0-uid[id] "cM_2" => "sM_-0-text0_0-uid"
```

# Update checkIds
