# Render `{"promise":{"value":{}}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-childScope0_0-uid"
>
  loading
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-childScope0_0-uid"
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
  for="sM_-childScope0_1-uid"
>
  initial
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-childScope0_1-uid"
/>
```
## Change
```
INSERT: label, #sM_-childScope0_2-uid
REMOVE: #sM_-childScope0_0-uid
REMOVE: #sM_-childScope0_2-uid
REMOVE: label
REMOVE: label
INSERT: label, #sM_-childScope0_1-uid
INSERT: label::text("initial")
```

# Update `{"promise":{}}`
