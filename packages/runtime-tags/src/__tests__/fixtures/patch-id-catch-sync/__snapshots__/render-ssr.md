# Render `{"rows":[{"id":1}]}`
```html
<span>
  plain
</span>
<label
  for="sM_1TUA"
>
  1
</label>
<input
  id="sM_1TUA"
/>
caught
<label
  for="sM_1UA"
>
  row 1
</label>
<input
  id="sM_1UA"
/>
```

# Update check

# Update `{"rows":[{"id":1},{"id":2}]}`
```html
<span>
  plain
</span>
<label
  for="sM_1TUA"
>
  1
</label>
<input
  id="sM_1TUA"
/>
caught
<label
  for="sM_1UA"
>
  row 1
</label>
<input
  id="sM_1UA"
/>
<span>
  plain
</span>
<label
  for="sM_2TUA"
>
  2
</label>
<input
  id="sM_2TUA"
/>
caught
<label
  for="sM_2UA"
>
  row 2
</label>
<input
  id="sM_2UA"
/>
```
## Change
```
REMOVE: p
INSERT: span:nth-of-type(2), label:nth-of-type(3), #sM_2TUA, p, label:nth-of-type(4), #sM_2UA
UPDATE: label:nth-of-type(3)[for] null => "sM_2TUA"
UPDATE: label:nth-of-type(3)::text " " => "2"
UPDATE: #sM_2TUA[id] null => "sM_2TUA"
INSERT: ::text("caught")
UPDATE: label:nth-of-type(4)[for] null => "sM_2UA"
UPDATE: label:nth-of-type(4)::text " " => "row 2"
UPDATE: #sM_2UA[id] null => "sM_2UA"
```

# Update check
