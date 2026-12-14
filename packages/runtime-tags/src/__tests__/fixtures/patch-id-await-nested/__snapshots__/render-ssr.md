# Render `{"items":[{"key":"a","outer":{"value":"a"},"inner":{"value":"a"}},{"key":"b","outer":{"value":"b"},"inner":{"value":"b"}}]}`

# Update
```html
<label
  for="sM_gaTA"
>
  a
</label>
<input
  id="sM_gaTA"
/>
<label
  for="sM_gbTA"
>
  b
</label>
<input
  id="sM_gbTA"
/>
```
## Change
```
INSERT: label:nth-of-type(1)
INSERT: label:nth-of-type(1)::text("a")
INSERT: #sM_gaTA
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(2)::text("b")
INSERT: #sM_gbTA
```

# Update check
