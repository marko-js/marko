# Render `{"items":[{"key":"a","outer":{"value":"a"},"inner":{"value":"a"}},{"key":"b","outer":{"value":"b"},"inner":{"value":"b"}}]}`

# Update
```html
<label
  for="sM_-_a_-childScope0_0-uid"
>
  a
</label>
<input
  id="sM_-_a_-childScope0_0-uid"
/>
<label
  for="sM_-_b_-childScope0_0-uid"
>
  b
</label>
<input
  id="sM_-_b_-childScope0_0-uid"
/>
```
## Change
```
INSERT: label:nth-of-type(1)
INSERT: label:nth-of-type(1)::text("a")
INSERT: #sM_-_a_-childScope0_0-uid
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(2)::text("b")
INSERT: #sM_-_b_-childScope0_0-uid
```

# Update check
