# Render `{"mode":0,"nested":true,"other":true}`
```html
<label
  for="sM_TA"
>
  field
</label>
<input
  id="sM_TA"
/>
<label
  for="sM_UA"
>
  field
</label>
<input
  id="sM_UA"
/>
<label
  for="sM_VA"
>
  field
</label>
<input
  id="sM_VA"
/>
<label
  for="sM_XA"
>
  field
</label>
<input
  id="sM_XA"
/>
<label
  for="sM_YA"
>
  field
</label>
<input
  id="sM_YA"
/>
<label
  for="sM_ZA"
>
  field
</label>
<input
  id="sM_ZA"
/>
```

# Update check

# Update `{"mode":1,"nested":true,"other":true}`
```html
<label
  for="sM_TA"
>
  field
</label>
<input
  id="sM_TA"
/>
<label
  for="sM_UA"
>
  field
</label>
<input
  id="sM_UA"
/>
<label
  for="sM_VA"
>
  field
</label>
<input
  id="sM_VA"
/>
<label
  for="sM_WA"
>
  field
</label>
<input
  id="sM_WA"
/>
<label
  for="sM_XA"
>
  field
</label>
<input
  id="sM_XA"
/>
<label
  for="sM_YA"
>
  field
</label>
<input
  id="sM_YA"
/>
<label
  for="sM_ZA"
>
  field
</label>
<input
  id="sM_ZA"
/>
```
## Change
```
REMOVE: #sM_TA
REMOVE: #sM_UA
REMOVE: #sM_VA
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_TA, label:nth-of-type(2), #sM_UA, label:nth-of-type(3), #sM_VA, label:nth-of-type(4), #sM_WA
```

# Update check

# Update `{"mode":2,"nested":false,"other":true}`
```html
<label
  for="sM_TA"
>
  field
</label>
<input
  id="sM_TA"
/>
<label
  for="sM_XA"
>
  field
</label>
<input
  id="sM_XA"
/>
<label
  for="sM_YA"
>
  field
</label>
<input
  id="sM_YA"
/>
<label
  for="sM_ZA"
>
  field
</label>
<input
  id="sM_ZA"
/>
```
## Change
```
REMOVE: #sM_TA
REMOVE: #sM_UA
REMOVE: #sM_VA
REMOVE: #sM_WA
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_TA
```

# Update check

# Update `{"mode":0,"nested":false,"other":false}`
```html
<label
  for="sM_TA"
>
  field
</label>
<input
  id="sM_TA"
/>
<label
  for="sM_XA"
>
  field
</label>
<input
  id="sM_XA"
/>
<label
  for="sM_YA"
>
  field
</label>
<input
  id="sM_YA"
/>
```
## Change
```
REMOVE: #sM_TA
REMOVE: #sM_ZA
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_TA
```

# Update check
