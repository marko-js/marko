# Render `{"left":true,"right":true}`
```html
<label
  for="cM_0"
>
  left
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  right
</label>
<input
  id="cM_1"
/>
<label
  for="cM_2"
>
  repeat
</label>
<input
  id="cM_2"
/>
<label
  for="cM_3"
>
  repeat
</label>
<input
  id="cM_3"
/>
```

# Update check

# Update `{"left":false,"right":true}`
```html
<label
  for="cM_1"
>
  right
</label>
<input
  id="cM_1"
/>
<label
  for="cM_2"
>
  repeat
</label>
<input
  id="cM_2"
/>
<label
  for="cM_3"
>
  repeat
</label>
<input
  id="cM_3"
/>
```
## Change
```
REMOVE: #cM_0
REMOVE: label
```

# Update check

# Update `{"left":true,"right":true}`
```html
<label
  for="cM_4"
>
  left
</label>
<input
  id="cM_4"
/>
<label
  for="cM_1"
>
  right
</label>
<input
  id="cM_1"
/>
<label
  for="cM_2"
>
  repeat
</label>
<input
  id="cM_2"
/>
<label
  for="cM_3"
>
  repeat
</label>
<input
  id="cM_3"
/>
```
## Change
```
INSERT: label:nth-of-type(1), #cM_4
```

# Update check
