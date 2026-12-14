# Render `{"show":true}`
```html
<label
  for="sM_-childScope0_0-uid"
>
  child
</label>
<input
  id="sM_-childScope0_0-uid"
/>
<input
  id="sM_-afterChild"
/>
<label
  for="sM_-afterChild"
>
  after child
</label>
<label
  for="sM_-text3_1-uid"
>
  dynamic
</label>
<input
  id="sM_-text3_1-uid"
/>
<input
  id="sM_-afterTag"
/>
<label
  for="sM_-afterTag"
>
  after tag
</label>
```

# Update check

# Update `{"show":false}`
```html
<input
  id="sM_-afterChild"
/>
<label
  for="sM_-afterChild"
>
  after child
</label>
<input
  id="sM_-afterTag"
/>
<label
  for="sM_-afterTag"
>
  after tag
</label>
```
## Change
```
REMOVE: #sM_-childScope0_0-uid
REMOVE: #sM_-text3_1-uid
REMOVE: label
REMOVE: label
```

# Update check

# Update `{"show":true}`
```html
<label
  for="sM_-childScope0_0-uid"
>
  child
</label>
<input
  id="sM_-childScope0_0-uid"
/>
<input
  id="sM_-afterChild"
/>
<label
  for="sM_-afterChild"
>
  after child
</label>
<label
  for="sM_-text3_1-uid"
>
  dynamic
</label>
<input
  id="sM_-text3_1-uid"
/>
<input
  id="sM_-afterTag"
/>
<label
  for="sM_-afterTag"
>
  after tag
</label>
```
## Change
```
INSERT: label:nth-of-type(1), #sM_-childScope0_0-uid
INSERT: label:nth-of-type(3), #sM_-text3_1-uid
UPDATE: label:nth-of-type(3)[for] null => "sM_-text3_1-uid"
UPDATE: label:nth-of-type(3)::text " " => "dynamic"
UPDATE: #sM_-text3_1-uid[id] null => "sM_-text3_1-uid"
```

# Update check
