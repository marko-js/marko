# Render `{"n":0}`
```html
<label
  for="sM_-a_"
>
  0
</label>
<input
  id="sM_-a_"
/>
<label
  for="sM_-a_-1"
>
  0
</label>
<input
  id="sM_-a_-1"
/>
```

# Update check

# Update `{"n":1}`
```html
<label
  for="sM_-a_"
>
  1
</label>
<input
  id="sM_-a_"
/>
<label
  for="sM_-a_-1"
>
  1
</label>
<input
  id="sM_-a_-1"
/>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "0" => "1"
UPDATE: label:nth-of-type(2)::text "0" => "1"
```

# Update check
