# Render `{"rows":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`
```html
<h1
  id="sM_A"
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

# Update `{"rows":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_gaTA"
>
  x
</label>
<input
  aria-describedby="sM_A"
  id="sM_gaTA"
/>
<label
  for="sM_gbTA"
>
  y
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbTA"
/>
```
## Change
```
REMOVE: p
REMOVE: p
INSERT: label:nth-of-type(1), #sM_gaTA
INSERT: label:nth-of-type(2), #sM_gbTA
```

# Update checkIds
