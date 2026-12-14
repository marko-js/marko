# Render `{"items":[{"key":"a","on":true},{"key":"b","on":false}]}`
```html
<label
  for="sM_-0-text0_0-uid"
>
  a
</label>
<input
  id="sM_-0-text0_0-uid"
/>
<span>
  b
</span>
<p>
  <label
    for="sM_-0-text0_1-bodyId"
  >
    a
  </label>
  <input
    id="sM_-0-text0_1-bodyId"
  />
</p>
<div>
  <label
    for="sM_-1-text0_1-bodyId"
  >
    b
  </label>
  <input
    id="sM_-1-text0_1-bodyId"
  />
</div>
<span>
  a
</span>
<label
  for="sM_-1-text0_2-nullId"
>
  b
</label>
<input
  id="sM_-1-text0_2-nullId"
/>
```

# Update checkIds

# Update `{"items":[{"key":"b","on":true},{"key":"c","on":false}]}`
```html
<label
  for="sM_-0-text0_0-uid"
>
  b
</label>
<input
  id="sM_-0-text0_0-uid"
/>
<span>
  c
</span>
<p>
  <label
    for="sM_-0-text0_1-bodyId"
  >
    b
  </label>
  <input
    id="sM_-0-text0_1-bodyId"
  />
</p>
<div>
  <label
    for="sM_-1-text0_1-bodyId"
  >
    c
  </label>
  <input
    id="sM_-1-text0_1-bodyId"
  />
</div>
<span>
  b
</span>
<label
  for="sM_-1-text0_2-nullId"
>
  c
</label>
<input
  id="sM_-1-text0_2-nullId"
/>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: span:nth-of-type(1)::text "b" => "c"
UPDATE: p > label::text "a" => "b"
UPDATE: div > label::text "b" => "c"
UPDATE: span:nth-of-type(2)::text "a" => "b"
UPDATE: label:nth-of-type(2)::text "b" => "c"
```

# Update checkIds

# Update `{"items":[{"key":"c","on":true}]}`
```html
<label
  for="sM_-0-text0_0-uid"
>
  c
</label>
<input
  id="sM_-0-text0_0-uid"
/>
<p>
  <label
    for="sM_-0-text0_1-bodyId"
  >
    c
  </label>
  <input
    id="sM_-0-text0_1-bodyId"
  />
</p>
<span>
  c
</span>
```
## Change
```
REMOVE: #sM_-1-text0_2-nullId
REMOVE: div
REMOVE: label
REMOVE: span
UPDATE: label::text "b" => "c"
UPDATE: p > label::text "b" => "c"
UPDATE: span::text "b" => "c"
```

# Update checkIds
