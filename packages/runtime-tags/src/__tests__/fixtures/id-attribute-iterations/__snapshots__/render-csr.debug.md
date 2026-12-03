# Render `{"items":["a","b"],"record":{"a":1},"end":1}`
```html
<label
  for="cM_0"
>
  a
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  b
</label>
<input
  id="cM_1"
/>
<label
  for="cM_2"
>
  a
</label>
<input
  id="cM_2"
/>
<label
  for="cM_3"
>
  0
</label>
<input
  id="cM_3"
/>
<label
  for="cM_4"
>
  1
</label>
<input
  id="cM_4"
/>
<label
  for="cM_5"
>
  0
</label>
<input
  id="cM_5"
/>
```

# Update check

# Update `{"items":["c"],"record":{"b":2,"c":3},"end":2}`
```html
<label
  for="cM_0"
>
  c
</label>
<input
  id="cM_0"
/>
<label
  for="cM_6"
>
  b
</label>
<input
  id="cM_6"
/>
<label
  for="cM_2"
>
  c
</label>
<input
  id="cM_2"
/>
<label
  for="cM_3"
>
  0
</label>
<input
  id="cM_3"
/>
<label
  for="cM_4"
>
  1
</label>
<input
  id="cM_4"
/>
<label
  for="cM_7"
>
  2
</label>
<input
  id="cM_7"
/>
<label
  for="cM_8"
>
  0
</label>
<input
  id="cM_8"
/>
<label
  for="cM_9"
>
  1
</label>
<input
  id="cM_9"
/>
```
## Change
```
REMOVE: #cM_1
REMOVE: #cM_5
REMOVE: label
REMOVE: label
UPDATE: label:nth-of-type(1)::text "a" => "c"
INSERT: label:nth-of-type(2), #cM_6
UPDATE: label:nth-of-type(3)::text "a" => "c"
INSERT: label:nth-of-type(6), #cM_7
INSERT: label:nth-of-type(7), #cM_8
INSERT: label:nth-of-type(8), #cM_9
```

# Update check
