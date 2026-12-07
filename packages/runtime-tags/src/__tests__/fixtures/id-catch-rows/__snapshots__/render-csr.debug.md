# Render `{"rows":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`
```html
<h1
  id="cM_0"
>
  Fields
</h1>
```

# Update
```html
<h1
  id="cM_0"
>
  Fields
</h1>
<p>
  1
</p>
<p>
  2
</p>
```
## Change
```
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text " " => "1"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text " " => "2"
```

# Update `{"rows":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`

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
  x
</label>
<input
  aria-describedby="cM_0"
  id="cM_1"
/>
<label
  for="cM_2"
>
  y
</label>
<input
  aria-describedby="cM_0"
  id="cM_2"
/>
```
## Change
```
REMOVE: p
REMOVE: p
INSERT: label:nth-of-type(1), #cM_1
UPDATE: #cM_1[aria-describedby] null => "cM_0"
INSERT: label:nth-of-type(2), #cM_2
UPDATE: #cM_2[aria-describedby] null => "cM_0"
```

# Update checkIds
