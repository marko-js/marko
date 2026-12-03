# Render `{"items":[{"key":"a"},{"key":"b"}]}`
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
```

# Update `{"items":[{"key":"b"},{"key":"c"}]}`
```html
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
  c
</label>
<input
  id="cM_2"
/>
```
## Change
```
REMOVE: #cM_0
REMOVE: label
INSERT: label:nth-of-type(2), #cM_2
```

# Update checkIds

# Update `{"items":[{"key":1},{"key":"1"},{"key":"-"},{"key":"_"}]}`
```html
<label
  for="cM_3"
>
  1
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
  -
</label>
<input
  id="cM_5"
/>
<label
  for="cM_6"
>
  _
</label>
<input
  id="cM_6"
/>
```
## Change
```
REMOVE: #cM_1
REMOVE: #cM_2
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #cM_3
INSERT: label:nth-of-type(2), #cM_4
INSERT: label:nth-of-type(3), #cM_5
INSERT: label:nth-of-type(4), #cM_6
```

# Update checkIds
