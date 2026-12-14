# Render `{"items":[{"key":"a"},{"key":"b"}]}`
```html
<label
  for="sM_gaA"
>
  a
</label>
<input
  id="sM_gaA"
/>
<label
  for="sM_gbA"
>
  b
</label>
<input
  id="sM_gbA"
/>
```

# Update `{"items":[{"key":"b"},{"key":"c"}]}`
```html
<label
  for="sM_gbA"
>
  b
</label>
<input
  id="sM_gbA"
/>
<label
  for="sM_gcA"
>
  c
</label>
<input
  id="sM_gcA"
/>
```
## Change
```
REMOVE: #sM_gaA
REMOVE: label
INSERT: label:nth-of-type(2), #sM_gcA
```

# Update checkIds

# Update `{"items":[{"key":1},{"key":"1"},{"key":"-"},{"key":"_"}]}`
```html
<label
  for="sM_1A"
>
  1
</label>
<input
  id="sM_1A"
/>
<label
  for="sM_g1A"
>
  1
</label>
<input
  id="sM_g1A"
/>
<label
  for="sM_g-A"
>
  -
</label>
<input
  id="sM_g-A"
/>
<label
  for="sM_g_A"
>
  _
</label>
<input
  id="sM_g_A"
/>
```
## Change
```
REMOVE: #sM_gbA
REMOVE: #sM_gcA
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_1A
INSERT: label:nth-of-type(2), #sM_g1A
INSERT: label:nth-of-type(3), #sM_g-A
INSERT: label:nth-of-type(4), #sM_g_A
```

# Update checkIds
