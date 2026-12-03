# Render `{"items":[{"promise":{"value":"a"}},{"promise":{"value":"b"}}]}`
```html
<label
  for="sM_1"
>
  before
</label>
<input
  id="sM_1"
/>
```

# Update
```html
<label
  for="sM_1"
>
  before
</label>
<input
  id="sM_1"
/>
<label
  for="sM_3"
>
  a
</label>
<input
  id="sM_3"
/>
<label
  for="sM_2"
>
  before
</label>
<input
  id="sM_2"
/>
```
## Change
```
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(2)::text("a")
INSERT: #sM_3
INSERT: label:nth-of-type(3)
INSERT: label:nth-of-type(3)::text("before")
INSERT: #sM_2
```

# Update check

# Update
```html
<label
  for="sM_1"
>
  before
</label>
<input
  id="sM_1"
/>
<label
  for="sM_3"
>
  a
</label>
<input
  id="sM_3"
/>
<label
  for="sM_2"
>
  before
</label>
<input
  id="sM_2"
/>
<label
  for="sM_4"
>
  b
</label>
<input
  id="sM_4"
/>
```
## Change
```
INSERT: label:nth-of-type(4)
INSERT: label:nth-of-type(4)::text("b")
INSERT: #sM_4
```
