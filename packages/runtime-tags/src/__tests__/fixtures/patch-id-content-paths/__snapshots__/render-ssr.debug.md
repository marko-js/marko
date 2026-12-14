# Render `{"flip":false,"items":[{"key":"a"},{"key":"b"}]}`
```html
<label
  for="sM_-childScope0_2-childScope0_0-uid"
>
  other
</label>
<input
  id="sM_-childScope0_2-childScope0_0-uid"
/>
<section
  name="dynamic"
>
  <label
    for="sM_-text1_4-childScope0_3-uid"
  >
    content
  </label>
  <input
    id="sM_-text1_4-childScope0_3-uid"
  />
</section>
<label
  for="sM_-childScope2_6-0-text0_1-childScope0_5-uid"
>
  a
</label>
<input
  id="sM_-childScope2_6-0-text0_1-childScope0_5-uid"
/>
<label
  for="sM_-childScope2_6-1-text0_1-childScope0_5-uid"
>
  b
</label>
<input
  id="sM_-childScope2_6-1-text0_1-childScope0_5-uid"
/>
<section>
  <label
    for="sM_-childScope3_8-text0_0-childScope0_7-uid"
  >
    forwarded
  </label>
  <input
    id="sM_-childScope3_8-text0_0-childScope0_7-uid"
  />
</section>
<aside>
  <label
    for="sM_-childScope3_8-text1_1-childScope0_7-uid"
  >
    forwarded
  </label>
  <input
    id="sM_-childScope3_8-text1_1-childScope0_7-uid"
  />
</aside>
<label
  for="sM_-childScope4_9-childScope0_0-childScope0_0-uid"
>
  nested
</label>
<input
  id="sM_-childScope4_9-childScope0_0-childScope0_0-uid"
/>
```

# Update checkIds

# Update `{"flip":true,"items":[{"key":"b"},{"key":"c"}]}`
```html
<label
  for="sM_-childScope0_2-childScope0_0-uid"
>
  first
</label>
<input
  id="sM_-childScope0_2-childScope0_0-uid"
/>
<label
  for="sM_-text1_4-uid"
>
  dynamic
</label>
<input
  id="sM_-text1_4-uid"
/>
<label
  for="sM_-text1_4-text3_0-childScope0_3-uid"
>
  content
</label>
<input
  id="sM_-text1_4-text3_0-childScope0_3-uid"
/>
<label
  for="sM_-childScope2_6-0-text0_1-childScope0_5-uid"
>
  b
</label>
<input
  id="sM_-childScope2_6-0-text0_1-childScope0_5-uid"
/>
<label
  for="sM_-childScope2_6-1-text0_1-childScope0_5-uid"
>
  c
</label>
<input
  id="sM_-childScope2_6-1-text0_1-childScope0_5-uid"
/>
<section>
  <label
    for="sM_-childScope3_8-text0_0-childScope0_7-uid"
  >
    forwarded
  </label>
  <input
    id="sM_-childScope3_8-text0_0-childScope0_7-uid"
  />
</section>
<aside>
  <label
    for="sM_-childScope3_8-text1_1-childScope0_7-uid"
  >
    forwarded
  </label>
  <input
    id="sM_-childScope3_8-text1_1-childScope0_7-uid"
  />
</aside>
<label
  for="sM_-childScope4_9-childScope0_0-childScope0_0-uid"
>
  nested
</label>
<input
  id="sM_-childScope4_9-childScope0_0-childScope0_0-uid"
/>
```
## Change
```
REMOVE: #sM_-childScope0_2-childScope0_0-uid
REMOVE: label
REMOVE: section
INSERT: label:nth-of-type(1), #sM_-childScope0_2-childScope0_0-uid
INSERT: label:nth-of-type(2), #sM_-text1_4-uid
UPDATE: label:nth-of-type(2)[for] null => "sM_-text1_4-uid"
UPDATE: label:nth-of-type(2)::text " " => "dynamic"
UPDATE: #sM_-text1_4-uid[id] null => "sM_-text1_4-uid"
INSERT: label:nth-of-type(3), #sM_-text1_4-text3_0-childScope0_3-uid
UPDATE: label:nth-of-type(3)[for] null => "sM_-text1_4-text3_0-childScope0_3-uid"
UPDATE: label:nth-of-type(3)::text " " => "content"
UPDATE: #sM_-text1_4-text3_0-childScope0_3-uid[id] null => "sM_-text1_4-text3_0-childScope0_3-uid"
UPDATE: label:nth-of-type(4)::text "a" => "b"
UPDATE: label:nth-of-type(5)::text "b" => "c"
```

# Update checkIds

# Update `{"flip":false,"items":[{"key":"c"},{"key":"a"}]}`
```html
<label
  for="sM_-childScope0_2-childScope0_0-uid"
>
  other
</label>
<input
  id="sM_-childScope0_2-childScope0_0-uid"
/>
<section
  name="dynamic"
>
  <label
    for="sM_-text1_4-childScope0_3-uid"
  >
    content
  </label>
  <input
    id="sM_-text1_4-childScope0_3-uid"
  />
</section>
<label
  for="sM_-childScope2_6-0-text0_1-childScope0_5-uid"
>
  c
</label>
<input
  id="sM_-childScope2_6-0-text0_1-childScope0_5-uid"
/>
<label
  for="sM_-childScope2_6-1-text0_1-childScope0_5-uid"
>
  a
</label>
<input
  id="sM_-childScope2_6-1-text0_1-childScope0_5-uid"
/>
<section>
  <label
    for="sM_-childScope3_8-text0_0-childScope0_7-uid"
  >
    forwarded
  </label>
  <input
    id="sM_-childScope3_8-text0_0-childScope0_7-uid"
  />
</section>
<aside>
  <label
    for="sM_-childScope3_8-text1_1-childScope0_7-uid"
  >
    forwarded
  </label>
  <input
    id="sM_-childScope3_8-text1_1-childScope0_7-uid"
  />
</aside>
<label
  for="sM_-childScope4_9-childScope0_0-childScope0_0-uid"
>
  nested
</label>
<input
  id="sM_-childScope4_9-childScope0_0-childScope0_0-uid"
/>
```
## Change
```
REMOVE: #sM_-childScope0_2-childScope0_0-uid
REMOVE: #sM_-text1_4-uid
REMOVE: #sM_-text1_4-text3_0-childScope0_3-uid
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #sM_-childScope0_2-childScope0_0-uid
INSERT: section:nth-of-type(1)
UPDATE: section:nth-of-type(1)[name] null => "dynamic"
UPDATE: section:nth-of-type(1) > label[for] null => "sM_-text1_4-childScope0_3-uid"
UPDATE: section:nth-of-type(1) > label::text " " => "content"
UPDATE: #sM_-text1_4-childScope0_3-uid[id] null => "sM_-text1_4-childScope0_3-uid"
UPDATE: label:nth-of-type(2)::text "b" => "c"
UPDATE: label:nth-of-type(3)::text "c" => "a"
```

# Update checkIds
