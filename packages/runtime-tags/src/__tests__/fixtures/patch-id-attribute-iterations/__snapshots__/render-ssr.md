# Render `{"items":["a","b"],"record":{"a":1},"end":1}`
```html
<label
  for="sM_Y0TUA"
>
  a
</label>
<input
  id="sM_Y0TUA"
/>
<label
  for="sM_Y1TUA"
>
  b
</label>
<input
  id="sM_Y1TUA"
/>
<label
  for="sM_Y2TVA"
>
  a
</label>
<input
  id="sM_Y2TVA"
/>
<label
  for="sM_Y3TWA"
>
  0
</label>
<input
  id="sM_Y3TWA"
/>
<label
  for="sM_Y4TWA"
>
  1
</label>
<input
  id="sM_Y4TWA"
/>
<label
  for="sM_Y5TXA"
>
  0
</label>
<input
  id="sM_Y5TXA"
/>
```

# Update check

# Update `{"items":["c"],"record":{"b":2,"c":3},"end":2}`
```html
<label
  for="sM_Y0TUA"
>
  c
</label>
<input
  id="sM_Y0TUA"
/>
<label
  for="sM_Y1TVA"
>
  b
</label>
<input
  id="sM_Y1TVA"
/>
<label
  for="sM_Y2TVA"
>
  c
</label>
<input
  id="sM_Y2TVA"
/>
<label
  for="sM_Y3TWA"
>
  0
</label>
<input
  id="sM_Y3TWA"
/>
<label
  for="sM_Y4TWA"
>
  1
</label>
<input
  id="sM_Y4TWA"
/>
<label
  for="sM_Y5TWA"
>
  2
</label>
<input
  id="sM_Y5TWA"
/>
<label
  for="sM_Y6TXA"
>
  0
</label>
<input
  id="sM_Y6TXA"
/>
<label
  for="sM_Y7TXA"
>
  1
</label>
<input
  id="sM_Y7TXA"
/>
```
## Change
```
REMOVE: #sM_Y1TUA
REMOVE: #sM_Y5TXA
REMOVE: label
REMOVE: label
UPDATE: label:nth-of-type(1)::text "a" => "c"
INSERT: label:nth-of-type(2), #sM_Y1TVA
UPDATE: label:nth-of-type(2)[for] null => "sM_Y1TVA"
UPDATE: label:nth-of-type(2)::text " " => "b"
UPDATE: #sM_Y1TVA[id] null => "sM_Y1TVA"
UPDATE: label:nth-of-type(3)::text "a" => "c"
INSERT: label:nth-of-type(6), #sM_Y5TWA
UPDATE: label:nth-of-type(6)[for] null => "sM_Y5TWA"
UPDATE: label:nth-of-type(6)::text " " => "2"
UPDATE: #sM_Y5TWA[id] null => "sM_Y5TWA"
INSERT: label:nth-of-type(7), #sM_Y6TXA
UPDATE: label:nth-of-type(7)[for] null => "sM_Y6TXA"
UPDATE: label:nth-of-type(7)::text " " => "0"
UPDATE: #sM_Y6TXA[id] null => "sM_Y6TXA"
INSERT: label:nth-of-type(8), #sM_Y7TXA
UPDATE: label:nth-of-type(8)[for] null => "sM_Y7TXA"
UPDATE: label:nth-of-type(8)::text " " => "1"
UPDATE: #sM_Y7TXA[id] null => "sM_Y7TXA"
```

# Update check
