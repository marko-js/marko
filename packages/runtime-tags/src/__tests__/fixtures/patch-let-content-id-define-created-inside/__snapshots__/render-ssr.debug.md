# Render `{"label":"a","on":false}`
```html
<button>
  clear
</button>
```

# Update check

# Update `{"label":"b","on":true}`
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
  b
</label>
```
## Change
```
INSERT: #cM_0, label:nth-of-type(1)
UPDATE: label:nth-of-type(1)::text " " => "b"
INSERT: #cM_1, label:nth-of-type(2)
UPDATE: label:nth-of-type(2)::text " " => "b"
```

# Update check
