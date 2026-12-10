# Render `{"items":[{"key":"a"},{"key":"b"}]}`
```html
<label
  for="sM_-_a_-uid"
>
  a
</label>
<input
  id="sM_-_a_-uid"
/>
<label
  for="sM_-_b_-uid"
>
  b
</label>
<input
  id="sM_-_b_-uid"
/>
```

# Update `{"items":[{"key":"b"},{"key":"c"}]}`
```html
<label
  for="sM_-_b_-uid"
>
  b
</label>
<input
  id="sM_-_b_-uid"
/>
<label
  for="sM_-_c_-uid"
>
  c
</label>
<input
  id="sM_-_c_-uid"
/>
```
## Change
```
REMOVE: #sM_-_a_-uid
REMOVE: label
INSERT: label:nth-of-type(2), #sM_-_c_-uid
```

# Update checkIds

# Update `{"items":[{"key":1},{"key":"1"},{"key":"-"},{"key":"_"}]}`
```html
<label
  for="sM_-1-uid"
>
  1
</label>
<input
  id="sM_-1-uid"
/>
<label
  for="sM_-_1_-uid"
>
  1
</label>
<input
  id="sM_-_1_-uid"
/>
<label
  for="sM_-__002d_-uid"
>
  -
</label>
<input
  id="sM_-__002d_-uid"
/>
<label
  for="sM_-__005f_-uid"
>
  _
</label>
<input
  id="sM_-__005f_-uid"
/>
```
## Change
```
REMOVE: #sM_-_b_-uid
REMOVE: #sM_-_c_-uid
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_-1-uid
INSERT: label:nth-of-type(2), #sM_-_1_-uid
INSERT: label:nth-of-type(3), #sM_-__002d_-uid
INSERT: label:nth-of-type(4), #sM_-__005f_-uid
```

# Update checkIds
