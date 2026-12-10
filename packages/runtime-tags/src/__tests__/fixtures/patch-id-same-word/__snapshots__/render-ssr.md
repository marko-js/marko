# Render `{"n":0}`
```html
<label
  for="sM_A"
>
  0
</label>
<input
  id="sM_A"
/>
<label
  for="sM_B"
>
  0
</label>
<input
  id="sM_B"
/>
```

# Update check

# Update `{"n":1}`
```html
<label
  for="sM_A"
>
  1
</label>
<input
  id="sM_A"
/>
<label
  for="sM_B"
>
  1
</label>
<input
  id="sM_B"
/>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "0" => "1"
UPDATE: label:nth-of-type(2)::text "0" => "1"
```

# Update check
