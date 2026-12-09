# Render `{"loaded":false,"items":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`
```html
<section
  name="a"
>
  <label
    for="sM_-_a_-text0_2-childScope0_1-uid"
  >
    a
  </label>
  <input
    id="sM_-_a_-text0_2-childScope0_1-uid"
  />
</section>
<section
  name="b"
>
  <label
    for="sM_-_b_-text0_2-childScope0_1-uid"
  >
    b
  </label>
  <input
    id="sM_-_b_-text0_2-childScope0_1-uid"
  />
</section>
```

# Update checkIds

# Update `{"loaded":true,"items":[{"key":"b","promise":{"value":"b"}},{"key":"c","promise":{"value":"c"}}]}`
```html
<label
  for="cM_0"
>
  loading
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  loading
</label>
<input
  id="cM_1"
/>
```
## Change
```
REMOVE: section
REMOVE: section
INSERT: label:nth-of-type(1), #cM_0
INSERT: label:nth-of-type(2), #cM_1
```

# Update checkIds

# Update `{"loaded":true,"items":[{"key":"b","promise":{"value":"b"}},{"key":"c","promise":{"value":"c"}}]}`
```html
<label
  for="sM_-_b_-text0_2-childScope0_0-uid"
>
  b
</label>
<input
  id="sM_-_b_-text0_2-childScope0_0-uid"
/>
<label
  for="sM_-_b_-text0_2-text1_1-childScope0_1-uid"
>
  b
</label>
<input
  id="sM_-_b_-text0_2-text1_1-childScope0_1-uid"
/>
<label
  for="sM_-_c_-text0_2-childScope0_0-uid"
>
  c
</label>
<input
  id="sM_-_c_-text0_2-childScope0_0-uid"
/>
<label
  for="sM_-_c_-text0_2-text1_1-childScope0_1-uid"
>
  c
</label>
<input
  id="sM_-_c_-text0_2-text1_1-childScope0_1-uid"
/>
```
## Change
```
REMOVE: #cM_0
REMOVE: #cM_1
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_-_b_-text0_2-childScope0_0-uid, label:nth-of-type(2), #sM_-_b_-text0_2-text1_1-childScope0_1-uid
INSERT: label:nth-of-type(3), #sM_-_c_-text0_2-childScope0_0-uid, label:nth-of-type(4), #sM_-_c_-text0_2-text1_1-childScope0_1-uid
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
    for="sM_-_a_-text0_2-childScope0_1-uid"
  >
    a
  </label>
  <input
    id="sM_-_a_-text0_2-childScope0_1-uid"
  />
</section>
```
## Change
```
REMOVE: #sM_-_b_-text0_2-childScope0_0-uid
REMOVE: #sM_-_b_-text0_2-text1_1-childScope0_1-uid
REMOVE: #sM_-_c_-text0_2-childScope0_0-uid
REMOVE: #sM_-_c_-text0_2-text1_1-childScope0_1-uid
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
    for="sM_-_c_-text0_2-childScope0_1-uid"
  >
    c
  </label>
  <input
    id="sM_-_c_-text0_2-childScope0_1-uid"
  />
</section>
<section
  name="a"
>
  <label
    for="sM_-_a_-text0_2-childScope0_1-uid"
  >
    a
  </label>
  <input
    id="sM_-_a_-text0_2-childScope0_1-uid"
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
