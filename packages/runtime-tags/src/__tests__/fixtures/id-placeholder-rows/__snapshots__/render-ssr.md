# Render `{"rows":[{"key":"a","promise":{"value":{}}},{"key":"b","promise":{"value":{}}}]}`
```html
<h1
  id="sM_1"
>
  Fields
</h1>
<label
  for="sM_2"
>
  a
</label>
<input
  aria-describedby="sM_1"
  id="sM_2"
/>
<label
  for="sM_3"
>
  b
</label>
<input
  aria-describedby="sM_1"
  id="sM_3"
/>
```

# Update checkIds

# Update
```html
<h1
  id="sM_1"
>
  Fields
</h1>
<label
  for="sM_4"
>
  x
</label>
<input
  aria-describedby="sM_1"
  id="sM_4"
/>
<label
  for="sM_5"
>
  y
</label>
<input
  aria-describedby="sM_1"
  id="sM_5"
/>
```
## Change
```
REMOVE: #sM_2
REMOVE: #sM_3
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_4
INSERT: label:nth-of-type(1)::text("x")
INSERT: label:nth-of-type(2), #sM_5
INSERT: label:nth-of-type(2)::text("y")
```

# Update checkIds
