# Render `{"promise":{"value":[{"key":"a"},{"key":"b"}]}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-childScope0_0-uid"
>
  loading
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-childScope0_0-uid"
/>
```

# Update checkIds

# Update
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-childScope0_2-uid"
>
  before
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-childScope0_2-uid"
/>
<label
  for="sM_-_a_-childScope0_3-uid"
>
  a
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_a_-childScope0_3-uid"
/>
<label
  for="sM_-_b_-childScope0_3-uid"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_3-uid"
/>
```
## Change
```
REMOVE: #sM_-childScope0_0-uid
REMOVE: label
INSERT: label:nth-of-type(1), #sM_-childScope0_2-uid, label:nth-of-type(2), #sM_-_a_-childScope0_3-uid, label:nth-of-type(3), #sM_-_b_-childScope0_3-uid
INSERT: label:nth-of-type(2)::text("a")
INSERT: label:nth-of-type(3)::text("b")
```

# Update `{"promise":{"value":[{"key":"b"},{"key":"c"}]}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="cM_0"
>
  loading
</label>
<input
  aria-describedby="sM_-heading"
  id="cM_0"
/>
```
## Change
```
REMOVE: #sM_-childScope0_2-uid
REMOVE: #sM_-_a_-childScope0_3-uid
REMOVE: #sM_-_b_-childScope0_3-uid
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label, #cM_0
UPDATE: #cM_0[aria-describedby] null => "sM_-heading"
```

# Update checkIds

# Update `{"promise":{"value":[{"key":"b"},{"key":"c"}]}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-childScope0_2-uid"
>
  before
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-childScope0_2-uid"
/>
<label
  for="sM_-_b_-childScope0_3-uid"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_3-uid"
/>
<label
  for="sM_-_c_-childScope0_3-uid"
>
  c
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_c_-childScope0_3-uid"
/>
```
## Change
```
REMOVE: #cM_0
REMOVE: label
INSERT: label:nth-of-type(1), #sM_-childScope0_2-uid, label:nth-of-type(2), #sM_-_b_-childScope0_3-uid, label:nth-of-type(3), #sM_-_c_-childScope0_3-uid
```

# Update checkIds

# Update `{"promise":{"value":{}}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="cM_1"
>
  loading
</label>
<input
  aria-describedby="sM_-heading"
  id="cM_1"
/>
```
## Change
```
REMOVE: #sM_-childScope0_2-uid
REMOVE: #sM_-_b_-childScope0_3-uid
REMOVE: #sM_-_c_-childScope0_3-uid
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label, #cM_1
UPDATE: #cM_1[aria-describedby] null => "sM_-heading"
```

# Update checkIds

# Update `{"promise":{"value":{}}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-childScope0_1-uid"
>
  caught
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-childScope0_1-uid"
/>
```
## Change
```
REMOVE: #cM_1
REMOVE: label
INSERT: label, #sM_-childScope0_1-uid
```

# Update checkIds

# Update `{"promise":{"value":[{"key":"d"},{"key":"b"}]}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="cM_2"
>
  loading
</label>
<input
  aria-describedby="sM_-heading"
  id="cM_2"
/>
```
## Change
```
INSERT: label, #sM_-childScope0_2-uid
REMOVE: #sM_-childScope0_1-uid
REMOVE: #sM_-childScope0_2-uid
REMOVE: label
REMOVE: label
INSERT: label, #cM_2
UPDATE: #cM_2[aria-describedby] null => "sM_-heading"
UPDATE: #sM_-childScope0_2-uid[aria-describedby] null => "sM_-heading"
UPDATE: #sM_-childScope0_2-uid[id] null => "sM_-childScope0_2-uid"
UPDATE: #document-fragment > label::text " " => "before"
UPDATE: #document-fragment > label[for] null => "sM_-childScope0_2-uid"
```

# Update checkIds

# Update `{"promise":{"value":[{"key":"d"},{"key":"b"}]}}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-childScope0_2-uid"
>
  before
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-childScope0_2-uid"
/>
<label
  for="sM_-_d_-childScope0_3-uid"
>
  d
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_d_-childScope0_3-uid"
/>
<label
  for="sM_-_b_-childScope0_3-uid"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_3-uid"
/>
```
## Change
```
REMOVE: #cM_2
REMOVE: label
INSERT: label:nth-of-type(1), #sM_-childScope0_2-uid, label:nth-of-type(2), #sM_-_d_-childScope0_3-uid, label:nth-of-type(3), #sM_-_b_-childScope0_3-uid
```
