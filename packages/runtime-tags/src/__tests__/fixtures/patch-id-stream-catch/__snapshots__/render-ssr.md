# Render `{"promise":{"value":{}}}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_TA"
>
  loading
</label>
<input
  aria-describedby="sM_A"
  id="sM_TA"
/>
```

# Update checkIds

# Update
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_UA"
>
  initial
</label>
<input
  aria-describedby="sM_A"
  id="sM_UA"
/>
```
## Change
```
INSERT: label, #sM_VA
REMOVE: #sM_TA
REMOVE: #sM_VA
REMOVE: label
REMOVE: label
INSERT: label, #sM_UA
INSERT: label::text("initial")
```

# Update `{"promise":{}}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_VA"
>
  before
</label>
<input
  aria-describedby="sM_A"
  id="sM_VA"
/>
<label
  for="sM_gaWA"
>
  a
</label>
<input
  aria-describedby="sM_A"
  id="sM_gaWA"
/>
```
## Change
```
REMOVE: #sM_UA
REMOVE: label
INSERT: label:nth-of-type(1), #sM_VA
UPDATE: label:nth-of-type(1)[for] null => "sM_VA"
UPDATE: label:nth-of-type(1)::text " " => "before"
UPDATE: #sM_VA[aria-describedby] null => "sM_A"
UPDATE: #sM_VA[id] null => "sM_VA"
INSERT: label:nth-of-type(2), #sM_gaWA
```
