# Render `{"rows":[{"key":"a","promise":{"value":{}}},{"key":"b","promise":{"value":{}}}]}`
```html
<h1
  id="cM_0"
>
  Fields
</h1>
```

# Update checkIds

# Update
```html
<h1
  id="cM_0"
>
  Fields
</h1>
<label
  for="cM_1"
>
  a
</label>
<input
  aria-describedby="cM_0"
  id="cM_1"
/>
<label
  for="cM_2"
>
  b
</label>
<input
  aria-describedby="cM_0"
  id="cM_2"
/>
```
## Change
```
INSERT: label:nth-of-type(1), #cM_1
UPDATE: #cM_1[aria-describedby] null => "cM_0"
INSERT: label:nth-of-type(2), #cM_2
UPDATE: #cM_2[aria-describedby] null => "cM_0"
```

# Update
```html
<h1
  id="cM_0"
>
  Fields
</h1>
<label
  for="cM_3"
>
  x
</label>
<input
  aria-describedby="cM_0"
  id="cM_3"
/>
<label
  for="cM_4"
>
  y
</label>
<input
  aria-describedby="cM_0"
  id="cM_4"
/>
```
## Change
```
REMOVE: #cM_1
REMOVE: #cM_2
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #cM_3
UPDATE: label:nth-of-type(1)[for] null => "cM_3"
UPDATE: label:nth-of-type(1)::text " " => "x"
UPDATE: #cM_3[aria-describedby] null => "cM_0"
UPDATE: #cM_3[id] null => "cM_3"
INSERT: label:nth-of-type(2), #cM_4
UPDATE: label:nth-of-type(2)[for] null => "cM_4"
UPDATE: label:nth-of-type(2)::text " " => "y"
UPDATE: #cM_4[aria-describedby] null => "cM_0"
UPDATE: #cM_4[id] null => "cM_4"
```

# Update checkIds
