# Render `{"show":true}`
```html
<label
  for="cM_2"
>
  child
</label>
<input
  id="cM_2"
/>
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  after child
</label>
<label
  for="cM_3"
>
  dynamic
</label>
<input
  id="cM_3"
/>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  after tag
</label>
```

# Update check

# Update `{"show":false}`
```html
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  after child
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  after tag
</label>
```
## Change
```
REMOVE: #cM_2
REMOVE: #cM_3
REMOVE: label
REMOVE: label
```

# Update check

# Update `{"show":true}`
```html
<label
  for="cM_4"
>
  child
</label>
<input
  id="cM_4"
/>
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  after child
</label>
<label
  for="cM_5"
>
  dynamic
</label>
<input
  id="cM_5"
/>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  after tag
</label>
```
## Change
```
INSERT: label:nth-of-type(1), #cM_4
INSERT: label:nth-of-type(3), #cM_5
UPDATE: label:nth-of-type(3)[for] null => "cM_5"
UPDATE: label:nth-of-type(3)::text " " => "dynamic"
UPDATE: #cM_5[id] null => "cM_5"
```

# Update check
