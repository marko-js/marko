# Render `{"promise":{"value":[{"key":"a"},{"key":"b"}]}}`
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
<label
  for="sM_gbWA"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbWA"
/>
```
## Change
```
REMOVE: #sM_TA
REMOVE: label
INSERT: label:nth-of-type(1), #sM_VA, label:nth-of-type(2), #sM_gaWA, label:nth-of-type(3), #sM_gbWA
INSERT: label:nth-of-type(2)::text("a")
INSERT: label:nth-of-type(3)::text("b")
```

# Update `{"promise":{"value":[{"key":"b"},{"key":"c"}]}}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="cM_0"
>
  loading
</label>
<input
  aria-describedby="sM_A"
  id="cM_0"
/>
```
## Change
```
REMOVE: #sM_VA
REMOVE: #sM_gaWA
REMOVE: #sM_gbWA
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label, #cM_0
UPDATE: #cM_0[aria-describedby] null => "sM_A"
```

# Update checkIds

# Update `{"promise":{"value":[{"key":"b"},{"key":"c"}]}}`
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
  for="sM_gbWA"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbWA"
/>
<label
  for="sM_gcWA"
>
  c
</label>
<input
  aria-describedby="sM_A"
  id="sM_gcWA"
/>
```
## Change
```
REMOVE: #cM_0
REMOVE: label
INSERT: label:nth-of-type(1), #sM_VA, label:nth-of-type(2), #sM_gbWA, label:nth-of-type(3), #sM_gcWA
```

# Update checkIds

# Update `{"promise":{"value":{}}}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="cM_1"
>
  loading
</label>
<input
  aria-describedby="sM_A"
  id="cM_1"
/>
```
## Change
```
REMOVE: #sM_VA
REMOVE: #sM_gbWA
REMOVE: #sM_gcWA
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label, #cM_1
UPDATE: #cM_1[aria-describedby] null => "sM_A"
```

# Update checkIds

# Update `{"promise":{"value":{}}}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_UA"
>
  caught
</label>
<input
  aria-describedby="sM_A"
  id="sM_UA"
/>
```
## Change
```
REMOVE: #cM_1
REMOVE: label
INSERT: label, #sM_UA
```

# Update checkIds

# Update `{"promise":{"value":[{"key":"d"},{"key":"b"}]}}`
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="cM_2"
>
  loading
</label>
<input
  aria-describedby="sM_A"
  id="cM_2"
/>
```
## Change
```
INSERT: label, #sM_VA
REMOVE: #sM_UA
REMOVE: #sM_VA
REMOVE: label
REMOVE: label
INSERT: label, #cM_2
UPDATE: #cM_2[aria-describedby] null => "sM_A"
UPDATE: #sM_VA[aria-describedby] null => "sM_A"
UPDATE: #sM_VA[id] null => "sM_VA"
UPDATE: #document-fragment > label::text " " => "before"
UPDATE: #document-fragment > label[for] null => "sM_VA"
```

# Update checkIds

# Update `{"promise":{"value":[{"key":"d"},{"key":"b"}]}}`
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
  for="sM_gdWA"
>
  d
</label>
<input
  aria-describedby="sM_A"
  id="sM_gdWA"
/>
<label
  for="sM_gbWA"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbWA"
/>
```
## Change
```
REMOVE: #cM_2
REMOVE: label
INSERT: label:nth-of-type(1), #sM_VA, label:nth-of-type(2), #sM_gdWA, label:nth-of-type(3), #sM_gbWA
```
