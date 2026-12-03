# Render `{"promise":{"value":{}}}`
```html
<h1
  id="sM_1"
>
  Fields
</h1>
<label
  for="sM_3"
>
  loading
</label>
<input
  aria-describedby="sM_1"
  id="sM_3"
/>
```

# Update checkIds

# Update
```html
<h1
  id="sM_1"
>
  Fields
</h1>
<label
  for="sM_4"
>
  initial
</label>
<input
  aria-describedby="sM_1"
  id="sM_4"
/>
```
## Change
```
INSERT: label, #sM_2
REMOVE: #sM_2
REMOVE: #sM_3
REMOVE: label
REMOVE: label
INSERT: label, #sM_4
INSERT: label::text("initial")
```
