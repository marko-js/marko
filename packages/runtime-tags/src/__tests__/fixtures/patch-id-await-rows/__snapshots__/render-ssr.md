# Render `{"items":[{"promise":{"value":"a"}},{"promise":{"value":"b"}}]}`
```html
<label
  for="sM_0TA"
>
  before
</label>
<input
  id="sM_0TA"
/>
```

# Update
```html
<label
  for="sM_0TA"
>
  before
</label>
<input
  id="sM_0TA"
/>
<label
  for="sM_0UA"
>
  a
</label>
<input
  id="sM_0UA"
/>
<label
  for="sM_1TA"
>
  before
</label>
<input
  id="sM_1TA"
/>
```
## Change
```
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(2)::text("a")
INSERT: #sM_0UA
INSERT: label:nth-of-type(3)
INSERT: label:nth-of-type(3)::text("before")
INSERT: #sM_1TA
```

# Update check

# Update
```html
<label
  for="sM_0TA"
>
  before
</label>
<input
  id="sM_0TA"
/>
<label
  for="sM_0UA"
>
  a
</label>
<input
  id="sM_0UA"
/>
<label
  for="sM_1TA"
>
  before
</label>
<input
  id="sM_1TA"
/>
<label
  for="sM_1UA"
>
  b
</label>
<input
  id="sM_1UA"
/>
```
## Change
```
INSERT: label:nth-of-type(4)
INSERT: label:nth-of-type(4)::text("b")
INSERT: #sM_1UA
```

# Update `{"items":[{"promise":{"value":"b"}},{"promise":{"value":"c"}}]}`
```html
<label
  for="sM_0TA"
>
  before
</label>
<input
  id="sM_0TA"
/>
<label
  for="sM_0UA"
>
  b
</label>
<input
  id="sM_0UA"
/>
<label
  for="sM_1TA"
>
  before
</label>
<input
  id="sM_1TA"
/>
<label
  for="sM_1UA"
>
  c
</label>
<input
  id="sM_1UA"
/>
```
## Change
```
REMOVE: #sM_0UA
REMOVE: #sM_1UA
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(2), #sM_0UA
INSERT: label:nth-of-type(4), #sM_1UA
```

# Update check
