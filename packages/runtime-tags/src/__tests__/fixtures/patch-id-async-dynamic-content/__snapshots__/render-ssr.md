# Render `{"loaded":false,"items":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`
```html
<section
  name="a"
>
  <label
    for="sM_gaVUA"
  >
    a
  </label>
  <input
    id="sM_gaVUA"
  />
</section>
<section
  name="b"
>
  <label
    for="sM_gbVUA"
  >
    b
  </label>
  <input
    id="sM_gbVUA"
  />
</section>
```

# Update checkIds

# Update `{"loaded":true,"items":[{"key":"b","promise":{"value":"b"}},{"key":"c","promise":{"value":"c"}}]}`
```html
<label
  for="cM_1"
>
  loading
</label>
<input
  id="cM_1"
/>
<label
  for="cM_0"
>
  loading
</label>
<input
  id="cM_0"
/>
```
## Change
```
REMOVE: section
REMOVE: section
INSERT: label:nth-of-type(1), #cM_1
INSERT: label:nth-of-type(2), #cM_0
```

# Update checkIds

# Update `{"loaded":true,"items":[{"key":"b","promise":{"value":"b"}},{"key":"c","promise":{"value":"c"}}]}`
```html
<label
  for="sM_gbVTA"
>
  b
</label>
<input
  id="sM_gbVTA"
/>
<label
  for="sM_gbVUUA"
>
  b
</label>
<input
  id="sM_gbVUUA"
/>
<label
  for="sM_gcVTA"
>
  c
</label>
<input
  id="sM_gcVTA"
/>
<label
  for="sM_gcVUUA"
>
  c
</label>
<input
  id="sM_gcVUUA"
/>
```
## Change
```
REMOVE: #cM_0
REMOVE: #cM_1
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_gbVTA, label:nth-of-type(2), #sM_gbVUUA
INSERT: label:nth-of-type(3), #sM_gcVTA, label:nth-of-type(4), #sM_gcVUUA
```

# Update checkIds

# Update `{"loaded":false,"items":[{"key":"c","promise":{"value":"c"}},{"key":"a","promise":{"value":"a"}}]}`
```html
<label
  for="cM_2"
>
  loading
</label>
<input
  id="cM_2"
/>
<section
  name="a"
>
  <label
    for="sM_gaVUA"
  >
    a
  </label>
  <input
    id="sM_gaVUA"
  />
</section>
```
## Change
```
REMOVE: #sM_gbVTA
REMOVE: #sM_gbVUUA
REMOVE: #sM_gcVTA
REMOVE: #sM_gcVUUA
REMOVE: label
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label, #cM_2
INSERT: section
```

# Update checkIds

# Update `{"loaded":false,"items":[{"key":"c","promise":{"value":"c"}},{"key":"a","promise":{"value":"a"}}]}`
```html
<section
  name="c"
>
  <label
    for="sM_gcVUA"
  >
    c
  </label>
  <input
    id="sM_gcVUA"
  />
</section>
<section
  name="a"
>
  <label
    for="sM_gaVUA"
  >
    a
  </label>
  <input
    id="sM_gaVUA"
  />
</section>
```
## Change
```
REMOVE: #cM_2
REMOVE: label
INSERT: section:nth-of-type(1)
```

# Update checkIds
