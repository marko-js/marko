# Render `{"items":[{"key":"a","outer":{"value":"a"},"inner":{"value":"a"}},{"key":"b","outer":{"value":"b"},"inner":{"value":"b"}}]}`

# Update
```html
<label
  for="sM_1"
>
  a
</label>
<input
  id="sM_1"
/>
<label
  for="sM_2"
>
  b
</label>
<input
  id="sM_2"
/>
```
## Change
```
INSERT: label:nth-of-type(1)
INSERT: label:nth-of-type(1)::text("a")
INSERT: #sM_1
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(2)::text("b")
INSERT: #sM_2
```

# Update check
