# Render `{"promise":{"value":{}}}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_TA"
>
  loading
</label>
<input
  aria-describedby="sM_A"
  id="sM_TA"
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
  for="sM_UA"
>
  initial
</label>
<input
  aria-describedby="sM_A"
  id="sM_UA"
/>
```
## Change
```
INSERT: label, #sM_VA
REMOVE: #sM_TA
REMOVE: #sM_VA
REMOVE: label
REMOVE: label
INSERT: label, #sM_UA
INSERT: label::text("initial")
```

# Update `{"promise":{}}`
