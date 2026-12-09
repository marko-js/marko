# Render `{"items":[{"key":"a"},{"key":"b"}]}`
```html
<h2
  id="sM_-headingId"
>
  Fields
</h2>
<label
  for="sM_-_a_-childScope0_0-uid"
>
  a
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_a_-childScope0_0-uid"
/>
<label
  for="sM_-_a_-childScope1_1-uid"
>
  a
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_a_-childScope1_1-uid"
/>
<label
  for="sM_-_b_-childScope0_0-uid"
>
  b
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_b_-childScope0_0-uid"
/>
<label
  for="sM_-_b_-childScope1_1-uid"
>
  b
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_b_-childScope1_1-uid"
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
  for="sM_-_b_-childScope0_0-uid"
>
  b
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_b_-childScope0_0-uid"
/>
<label
  for="sM_-_b_-childScope1_1-uid"
>
  b
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_b_-childScope1_1-uid"
/>
<label
  for="sM_-_c_-childScope0_0-uid"
>
  c
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_c_-childScope0_0-uid"
/>
<label
  for="sM_-_c_-childScope1_1-uid"
>
  c
</label>
<input
  aria-describedby="sM_-headingId"
  id="sM_-_c_-childScope1_1-uid"
/>
```
## Change
```
REMOVE: #sM_-_a_-childScope0_0-uid
REMOVE: #sM_-_a_-childScope1_1-uid
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(3), #sM_-_c_-childScope0_0-uid, label:nth-of-type(4), #sM_-_c_-childScope1_1-uid
UPDATE: label:nth-of-type(3)[for] null => "sM_-_c_-childScope0_0-uid"
UPDATE: label:nth-of-type(3)::text " " => "c"
UPDATE: #sM_-_c_-childScope0_0-uid[aria-describedby] null => "sM_-headingId"
UPDATE: #sM_-_c_-childScope0_0-uid[id] null => "sM_-_c_-childScope0_0-uid"
UPDATE: label:nth-of-type(4)[for] null => "sM_-_c_-childScope1_1-uid"
UPDATE: label:nth-of-type(4)::text " " => "c"
UPDATE: #sM_-_c_-childScope1_1-uid[aria-describedby] null => "sM_-headingId"
UPDATE: #sM_-_c_-childScope1_1-uid[id] null => "sM_-_c_-childScope1_1-uid"
```

# Update checkIds
