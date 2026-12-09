# Render `{"rows":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`
```html
<h1
  id="sM_-heading"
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
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-_a_-childScope0_0-uid"
>
  x
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_a_-childScope0_0-uid"
/>
<label
  for="sM_-_b_-childScope0_0-uid"
>
  y
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_0-uid"
/>
```
## Change
```
REMOVE: p
REMOVE: p
INSERT: label:nth-of-type(1), #sM_-_a_-childScope0_0-uid
INSERT: label:nth-of-type(2), #sM_-_b_-childScope0_0-uid
```

# Update checkIds
