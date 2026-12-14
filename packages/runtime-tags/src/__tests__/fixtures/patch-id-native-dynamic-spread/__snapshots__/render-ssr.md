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

# Update checkIds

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
INSERT: div > label, #sM_0TA
UPDATE: div > label[for] "cM_0" => "sM_0TA"
UPDATE: #sM_0TA[id] "cM_0" => "sM_0TA"
INSERT: p
INSERT: p > label, #sM_1TA
UPDATE: p > label[for] "cM_1" => "sM_1TA"
UPDATE: #sM_1TA[id] "cM_1" => "sM_1TA"
```

# Update checkIds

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
INSERT: p > label, #sM_0TA
UPDATE: p > label[for] "cM_2" => "sM_0TA"
UPDATE: #sM_0TA[id] "cM_2" => "sM_0TA"
```

# Update checkIds
