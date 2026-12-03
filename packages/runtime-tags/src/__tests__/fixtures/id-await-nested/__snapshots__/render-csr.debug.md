# Render `{"items":[{"key":"a","outer":{"value":"a"},"inner":{"value":"a"}},{"key":"b","outer":{"value":"b"},"inner":{"value":"b"}}]}`

# Update
```html
<label
  for="cM_0"
>
  a
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  b
</label>
<input
  id="cM_1"
/>
```
## Change
```
INSERT: label:nth-of-type(1), #cM_0
UPDATE: label:nth-of-type(1)::text " " => "a"
INSERT: label:nth-of-type(2), #cM_1
UPDATE: label:nth-of-type(2)::text " " => "b"
```

# Update check
