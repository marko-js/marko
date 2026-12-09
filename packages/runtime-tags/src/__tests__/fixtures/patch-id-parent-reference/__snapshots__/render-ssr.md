# Render `{"items":[{"key":"a"},{"key":"b"}]}`
```html
<h2
  id="sM_A"
>
  Fields
</h2>
<label
  for="sM_gaB"
>
  a
</label>
<input
  aria-describedby="sM_A"
  id="sM_gaB"
/>
<label
  for="sM_gbB"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbB"
/>
```

# Update `{"items":[{"key":"b"},{"key":"c"}]}`
```html
<h2
  id="sM_A"
>
  Fields
</h2>
<label
  for="sM_gbB"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbB"
/>
<label
  for="sM_gcB"
>
  c
</label>
<input
  aria-describedby="sM_A"
  id="sM_gcB"
/>
```
## Change
```
REMOVE: #sM_gaB
REMOVE: label
INSERT: label:nth-of-type(2), #sM_gcB
UPDATE: label:nth-of-type(2)[for] null => "sM_gcB"
UPDATE: label:nth-of-type(2)::text " " => "c"
UPDATE: #sM_gcB[aria-describedby] null => "sM_A"
UPDATE: #sM_gcB[id] null => "sM_gcB"
```

# Update checkReferences
