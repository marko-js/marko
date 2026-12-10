# Render `{"rows":[{"key":"a","promise":{"value":{}}},{"key":"b","promise":{"value":{}}}]}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_gaTA"
>
  a
</label>
<input
  aria-describedby="sM_A"
  id="sM_gaTA"
/>
<label
  for="sM_gbTA"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbTA"
/>
```

# Update checkIds

# Update
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_gaUA"
>
  x
</label>
<input
  aria-describedby="sM_A"
  id="sM_gaUA"
/>
<label
  for="sM_gbUA"
>
  y
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbUA"
/>
```
## Change
```
REMOVE: #sM_gaTA
REMOVE: #sM_gbTA
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_gaUA
INSERT: label:nth-of-type(1)::text("x")
INSERT: label:nth-of-type(2), #sM_gbUA
INSERT: label:nth-of-type(2)::text("y")
```

# Update checkIds
