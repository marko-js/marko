# Render `{"mode":0,"nested":true,"other":true}`
```html
<label
  for="cM_2"
>
  field
</label>
<input
  id="cM_2"
/>
<label
  for="cM_4"
>
  field
</label>
<input
  id="cM_4"
/>
<label
  for="cM_5"
>
  field
</label>
<input
  id="cM_5"
/>
<label
  for="cM_0"
>
  field
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  field
</label>
<input
  id="cM_1"
/>
<label
  for="cM_3"
>
  field
</label>
<input
  id="cM_3"
/>
```

# Update check

# Update `{"mode":1,"nested":true,"other":true}`
```html
<label
  for="cM_6"
>
  field
</label>
<input
  id="cM_6"
/>
<label
  for="cM_7"
>
  field
</label>
<input
  id="cM_7"
/>
<label
  for="cM_8"
>
  field
</label>
<input
  id="cM_8"
/>
<label
  for="cM_9"
>
  field
</label>
<input
  id="cM_9"
/>
<label
  for="cM_0"
>
  field
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  field
</label>
<input
  id="cM_1"
/>
<label
  for="cM_3"
>
  field
</label>
<input
  id="cM_3"
/>
```
## Change
```
REMOVE: #cM_2
REMOVE: #cM_4
REMOVE: #cM_5
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #cM_6, label:nth-of-type(2), #cM_7, label:nth-of-type(3), #cM_8, label:nth-of-type(4), #cM_9
```

# Update check

# Update `{"mode":2,"nested":false,"other":true}`
```html
<label
  for="cM_a"
>
  field
</label>
<input
  id="cM_a"
/>
<label
  for="cM_0"
>
  field
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  field
</label>
<input
  id="cM_1"
/>
<label
  for="cM_3"
>
  field
</label>
<input
  id="cM_3"
/>
```
## Change
```
REMOVE: #cM_6
REMOVE: #cM_7
REMOVE: #cM_8
REMOVE: #cM_9
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #cM_a
```

# Update check

# Update `{"mode":0,"nested":false,"other":false}`
```html
<label
  for="cM_b"
>
  field
</label>
<input
  id="cM_b"
/>
<label
  for="cM_0"
>
  field
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  field
</label>
<input
  id="cM_1"
/>
```
## Change
```
REMOVE: #cM_3
REMOVE: #cM_a
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #cM_b
```

# Update check
