# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1TTA"
/>
<label
  for="sM_1TTA"
>
  a
</label>
<input
  id="sM_1TUA"
/>
<label
  for="sM_1TUA"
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
  id="sM_1TTA"
/>
<label
  for="sM_1TTA"
>
  b
</label>
<input
  id="sM_1TUA"
/>
<label
  for="sM_1TUA"
>
  b
</label>
<button>
  clear
</button>
<input
  id="sM_2TTA"
/>
<label
  for="sM_2TTA"
>
  b
</label>
<input
  id="sM_2TUA"
/>
<label
  for="sM_2TUA"
>
  b
</label>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: label:nth-of-type(2)::text "a" => "b"
INSERT: button:nth-of-type(2), #sM_2TTA, label:nth-of-type(3), #sM_2TUA, label:nth-of-type(4)
```

# Update check

# Update `{"label":"c","rows":[{"id":1},{"id":2},{"id":3}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1TTA"
/>
<label
  for="sM_1TTA"
>
  c
</label>
<input
  id="sM_1TUA"
/>
<label
  for="sM_1TUA"
>
  c
</label>
<button>
  clear
</button>
<input
  id="sM_2TTA"
/>
<label
  for="sM_2TTA"
>
  c
</label>
<input
  id="sM_2TUA"
/>
<label
  for="sM_2TUA"
>
  c
</label>
<button>
  clear
</button>
<input
  id="sM_3TTA"
/>
<label
  for="sM_3TTA"
>
  c
</label>
<input
  id="sM_3TUA"
/>
<label
  for="sM_3TUA"
>
  c
</label>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "b" => "c"
UPDATE: label:nth-of-type(2)::text "b" => "c"
UPDATE: label:nth-of-type(3)::text "b" => "c"
UPDATE: label:nth-of-type(4)::text "b" => "c"
INSERT: button:nth-of-type(3), #sM_3TTA, label:nth-of-type(5), #sM_3TUA, label:nth-of-type(6)
```

# Update check
