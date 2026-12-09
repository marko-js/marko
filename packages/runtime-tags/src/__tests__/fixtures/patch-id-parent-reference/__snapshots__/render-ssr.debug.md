# Render `{"items":[{"key":"a"},{"key":"b"}]}`
```html
<h2
  id="sM_-headingId"
>
  Fields
</h2>
<label
  for="sM_-_a_-uid"
>
  a
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_a_-uid"
/>
<label
  for="sM_-_b_-uid"
>
  b
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_b_-uid"
/>
```

# Update `{"items":[{"key":"b"},{"key":"c"}]}`
```html
<h2
  id="sM_-headingId"
>
  Fields
</h2>
<label
  for="sM_-_b_-uid"
>
  b
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_b_-uid"
/>
<label
  for="sM_-_c_-uid"
>
  c
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_c_-uid"
/>
```
## Change
```
REMOVE: #sM_-_a_-uid
REMOVE: label
INSERT: label:nth-of-type(2), #sM_-_c_-uid
UPDATE: label:nth-of-type(2)[for] null => "sM_-_c_-uid"
UPDATE: label:nth-of-type(2)::text " " => "c"
UPDATE: #sM_-_c_-uid[aria-describedby] null => "sM_-headingId"
UPDATE: #sM_-_c_-uid[id] null => "sM_-_c_-uid"
```

# Update checkReferences
