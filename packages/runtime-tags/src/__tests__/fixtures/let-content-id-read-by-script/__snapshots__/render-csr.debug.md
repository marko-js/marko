# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  data-self="cM_0"
  id="cM_0"
/>
<label
  for="cM_0"
>
  a
</label>
<input
  data-self="cM_1"
  id="cM_1"
/>
<label
  for="cM_1"
>
  a
</label>
```

# Update check

# Update `{"label":"b","rows":[{"id":1},{"id":2}]}`
```html
<button>
  clear
</button>
<input
  data-self="cM_0"
  id="cM_0"
/>
<label
  for="cM_0"
>
  b
</label>
<input
  data-self="cM_1"
  id="cM_1"
/>
<label
  for="cM_1"
>
  b
</label>
<button>
  clear
</button>
<input
  data-self="cM_2"
  id="cM_2"
/>
<label
  for="cM_2"
>
  b
</label>
<input
  data-self="cM_3"
  id="cM_3"
/>
<label
  for="cM_3"
>
  b
</label>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: label:nth-of-type(2)::text "a" => "b"
INSERT: button:nth-of-type(2), #cM_2, label:nth-of-type(3), #cM_3, label:nth-of-type(4)
UPDATE: #cM_2[data-self] null => "cM_2"
UPDATE: label:nth-of-type(3)::text " " => "b"
UPDATE: #cM_3[data-self] null => "cM_3"
UPDATE: label:nth-of-type(4)::text " " => "b"
```

# Update check
