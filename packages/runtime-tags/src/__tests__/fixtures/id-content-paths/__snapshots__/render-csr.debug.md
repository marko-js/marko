# Render `{"flip":false,"items":[{"key":"a"},{"key":"b"}]}`
```html
<label
  for="cM_3"
>
  other
</label>
<input
  id="cM_3"
/>
<section
  name="dynamic"
>
  <label
    for="cM_4"
  >
    content
  </label>
  <input
    id="cM_4"
  />
</section>
<label
  for="cM_5"
>
  a
</label>
<input
  id="cM_5"
/>
<label
  for="cM_6"
>
  b
</label>
<input
  id="cM_6"
/>
<section>
  <label
    for="cM_0"
  >
    forwarded
  </label>
  <input
    id="cM_0"
  />
</section>
<aside>
  <label
    for="cM_1"
  >
    forwarded
  </label>
  <input
    id="cM_1"
  />
</aside>
<label
  for="cM_2"
>
  nested
</label>
<input
  id="cM_2"
/>
```

# Update checkIds

# Update `{"flip":true,"items":[{"key":"b"},{"key":"c"}]}`
```html
<label
  for="cM_7"
>
  first
</label>
<input
  id="cM_7"
/>
<label
  for="cM_8"
>
  dynamic
</label>
<input
  id="cM_8"
/>
<label
  for="cM_9"
>
  content
</label>
<input
  id="cM_9"
/>
<label
  for="cM_5"
>
  b
</label>
<input
  id="cM_5"
/>
<label
  for="cM_6"
>
  c
</label>
<input
  id="cM_6"
/>
<section>
  <label
    for="cM_0"
  >
    forwarded
  </label>
  <input
    id="cM_0"
  />
</section>
<aside>
  <label
    for="cM_1"
  >
    forwarded
  </label>
  <input
    id="cM_1"
  />
</aside>
<label
  for="cM_2"
>
  nested
</label>
<input
  id="cM_2"
/>
```
## Change
```
REMOVE: #cM_3
REMOVE: label
REMOVE: section
INSERT: label:nth-of-type(1), #cM_7
INSERT: label:nth-of-type(2), #cM_8
UPDATE: label:nth-of-type(2)[for] null => "cM_8"
UPDATE: label:nth-of-type(2)::text " " => "dynamic"
UPDATE: #cM_8[id] null => "cM_8"
INSERT: label:nth-of-type(3), #cM_9
UPDATE: label:nth-of-type(4)::text "a" => "b"
UPDATE: label:nth-of-type(5)::text "b" => "c"
```

# Update checkIds

# Update `{"flip":false,"items":[{"key":"c"},{"key":"a"}]}`
```html
<label
  for="cM_a"
>
  other
</label>
<input
  id="cM_a"
/>
<section
  name="dynamic"
>
  <label
    for="cM_b"
  >
    content
  </label>
  <input
    id="cM_b"
  />
</section>
<label
  for="cM_5"
>
  c
</label>
<input
  id="cM_5"
/>
<label
  for="cM_6"
>
  a
</label>
<input
  id="cM_6"
/>
<section>
  <label
    for="cM_0"
  >
    forwarded
  </label>
  <input
    id="cM_0"
  />
</section>
<aside>
  <label
    for="cM_1"
  >
    forwarded
  </label>
  <input
    id="cM_1"
  />
</aside>
<label
  for="cM_2"
>
  nested
</label>
<input
  id="cM_2"
/>
```
## Change
```
REMOVE: #cM_7
REMOVE: #cM_8
REMOVE: #cM_9
REMOVE: label
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(1), #cM_a
INSERT: section:nth-of-type(1)
UPDATE: section:nth-of-type(1)[name] null => "dynamic"
UPDATE: label:nth-of-type(2)::text "b" => "c"
UPDATE: label:nth-of-type(3)::text "c" => "a"
```

# Update checkIds
