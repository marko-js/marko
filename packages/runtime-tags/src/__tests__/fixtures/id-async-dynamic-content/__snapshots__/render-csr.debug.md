# Render `{"loaded":false,"items":[{"key":"a","promise":{}},{"key":"b","promise":{}}]}`

# Update
```html
<section
  name="a"
>
  <label
    for="cM_0"
  >
    a
  </label>
  <input
    id="cM_0"
  />
</section>
<section
  name="b"
>
  <label
    for="cM_1"
  >
    b
  </label>
  <input
    id="cM_1"
  />
</section>
```
## Change
```
INSERT: section:nth-of-type(1)
UPDATE: section:nth-of-type(1)[name] null => "a"
INSERT: section:nth-of-type(2)
UPDATE: section:nth-of-type(2)[name] null => "b"
```

# Update checkIds

# Update `{"loaded":true,"items":[{"key":"b","promise":{}},{"key":"c","promise":{}}]}`
```html
<section
  name="b"
>
  <label
    for="cM_1"
  >
    b
  </label>
  <input
    id="cM_1"
  />
</section>
```
## Change
```
REMOVE: section
```

# Update
```html
<label
  for="cM_2"
>
  b
</label>
<input
  id="cM_2"
/>
<label
  for="cM_3"
>
  b
</label>
<input
  id="cM_3"
/>
<label
  for="cM_4"
>
  c
</label>
<input
  id="cM_4"
/>
<label
  for="cM_5"
>
  c
</label>
<input
  id="cM_5"
/>
```
## Change
```
REMOVE: section
INSERT: label:nth-of-type(1), #cM_2
UPDATE: label:nth-of-type(1)::text " " => "b"
INSERT: label:nth-of-type(2), #cM_3
INSERT: label:nth-of-type(3), #cM_4
UPDATE: label:nth-of-type(3)::text " " => "c"
INSERT: label:nth-of-type(4), #cM_5
```

# Update checkIds

# Update `{"loaded":false,"items":[{"key":"c","promise":{}},{"key":"a","promise":{}}]}`
```html
<label
  for="cM_4"
>
  c
</label>
<input
  id="cM_4"
/>
<label
  for="cM_5"
>
  c
</label>
<input
  id="cM_5"
/>
```
## Change
```
REMOVE: #cM_2
REMOVE: #cM_3
REMOVE: label
REMOVE: label
```

# Update
```html
<section
  name="c"
>
  <label
    for="cM_6"
  >
    c
  </label>
  <input
    id="cM_6"
  />
</section>
<section
  name="a"
>
  <label
    for="cM_7"
  >
    a
  </label>
  <input
    id="cM_7"
  />
</section>
```
## Change
```
REMOVE: #cM_4
REMOVE: #cM_5
REMOVE: label
REMOVE: label
INSERT: section:nth-of-type(1)
UPDATE: section:nth-of-type(1)[name] null => "c"
INSERT: section:nth-of-type(2)
UPDATE: section:nth-of-type(2)[name] null => "a"
```

# Update checkIds
