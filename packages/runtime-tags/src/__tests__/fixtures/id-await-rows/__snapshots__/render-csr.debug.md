# Render `{"items":[{"promise":{"value":"a"}},{"promise":{"value":"b"}}]}`
```html
<label
  for="cM_0"
>
  before
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  before
</label>
<input
  id="cM_1"
/>
```

# Update
```html
<label
  for="cM_0"
>
  before
</label>
<input
  id="cM_0"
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
  for="cM_1"
>
  before
</label>
<input
  id="cM_1"
/>
```
## Change
```
INSERT: label:nth-of-type(2), #cM_2
UPDATE: label:nth-of-type(2)::text " " => "a"
```

# Update
```html
<label
  for="cM_0"
>
  before
</label>
<input
  id="cM_0"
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
  for="cM_1"
>
  before
</label>
<input
  id="cM_1"
/>
<label
  for="cM_3"
>
  b
</label>
<input
  id="cM_3"
/>
```
## Change
```
INSERT: label:nth-of-type(4), #cM_3
UPDATE: label:nth-of-type(4)::text " " => "b"
```

# Update check

# Update `{"items":[{"promise":{}},{"promise":{}}]}`

# Update
```html
<label
  for="cM_0"
>
  before
</label>
<input
  id="cM_0"
/>
<label
  for="cM_2"
>
  b
</label>
<input
  id="cM_2"
/>
<label
  for="cM_1"
>
  before
</label>
<input
  id="cM_1"
/>
<label
  for="cM_3"
>
  c
</label>
<input
  id="cM_3"
/>
```
## Change
```
UPDATE: label:nth-of-type(2)::text "a" => "b"
UPDATE: label:nth-of-type(4)::text "b" => "c"
```

# Update check
