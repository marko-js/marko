# Render `{"label":"a","show":false,"items":[]}`
```html
<button>
  clear
</button>
```

# Update check

# Update `{"label":"b","show":true,"items":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  b
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  1
</label>
<input
  id="cM_2"
/>
<label
  for="cM_2"
>
  b
</label>
<input
  id="cM_3"
/>
<label
  for="cM_3"
>
  1
</label>
```
## Change
```
INSERT: #cM_0, label:nth-of-type(1)
UPDATE: label:nth-of-type(1)::text " " => "b"
INSERT: #cM_1, label:nth-of-type(2)
INSERT: #cM_2, label:nth-of-type(3)
UPDATE: label:nth-of-type(3)::text " " => "b"
INSERT: #cM_3, label:nth-of-type(4)
```

# Update check
