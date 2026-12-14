# Render `{"left":true,"right":true}`
```html
<label
  for="sM_TA"
>
  left
</label>
<input
  id="sM_TA"
/>
<label
  for="sM_UA"
>
  right
</label>
<input
  id="sM_UA"
/>
<label
  for="sM_WVA"
>
  repeat
</label>
<input
  id="sM_WVA"
/>
<label
  for="sM_XVA"
>
  repeat
</label>
<input
  id="sM_XVA"
/>
```

# Update check

# Update `{"left":false,"right":true}`
```html
<label
  for="sM_UA"
>
  right
</label>
<input
  id="sM_UA"
/>
<label
  for="sM_WVA"
>
  repeat
</label>
<input
  id="sM_WVA"
/>
<label
  for="sM_XVA"
>
  repeat
</label>
<input
  id="sM_XVA"
/>
```
## Change
```
REMOVE: #sM_TA
REMOVE: label
```

# Update check

# Update `{"left":true,"right":true}`
```html
<label
  for="sM_TA"
>
  left
</label>
<input
  id="sM_TA"
/>
<label
  for="sM_UA"
>
  right
</label>
<input
  id="sM_UA"
/>
<label
  for="sM_WVA"
>
  repeat
</label>
<input
  id="sM_WVA"
/>
<label
  for="sM_XVA"
>
  repeat
</label>
<input
  id="sM_XVA"
/>
```
## Change
```
INSERT: label:nth-of-type(1), #sM_TA
```

# Update check
