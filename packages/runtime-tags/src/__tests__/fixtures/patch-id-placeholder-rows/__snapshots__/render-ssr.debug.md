# Render `{"rows":[{"key":"a","promise":{"value":{}}},{"key":"b","promise":{"value":{}}}]}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-_a_-childScope0_0-uid"
>
  a
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_a_-childScope0_0-uid"
/>
<label
  for="sM_-_b_-childScope0_0-uid"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_0-uid"
/>
```

# Update checkIds

# Update
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-_a_-childScope0_1-uid"
>
  x
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_a_-childScope0_1-uid"
/>
<label
  for="sM_-_b_-childScope0_1-uid"
>
  y
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_1-uid"
/>
```
## Change
```
REMOVE: #sM_-_a_-childScope0_0-uid
REMOVE: #sM_-_b_-childScope0_0-uid
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_-_a_-childScope0_1-uid
INSERT: label:nth-of-type(1)::text("x")
INSERT: label:nth-of-type(2), #sM_-_b_-childScope0_1-uid
INSERT: label:nth-of-type(2)::text("y")
```

# Update checkIds
