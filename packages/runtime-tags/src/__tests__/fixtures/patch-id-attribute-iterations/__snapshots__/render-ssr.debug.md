# Render `{"items":["a","b"],"record":{"a":1},"end":1}`
```html
<label
  for="sM_-childScope0_5-0-text0_0-childScope0_1-uid"
>
  a
</label>
<input
  id="sM_-childScope0_5-0-text0_0-childScope0_1-uid"
/>
<label
  for="sM_-childScope0_5-1-text0_0-childScope0_1-uid"
>
  b
</label>
<input
  id="sM_-childScope0_5-1-text0_0-childScope0_1-uid"
/>
<label
  for="sM_-childScope0_5-2-text0_0-childScope0_2-uid"
>
  a
</label>
<input
  id="sM_-childScope0_5-2-text0_0-childScope0_2-uid"
/>
<label
  for="sM_-childScope0_5-3-text0_0-childScope0_3-uid"
>
  0
</label>
<input
  id="sM_-childScope0_5-3-text0_0-childScope0_3-uid"
/>
<label
  for="sM_-childScope0_5-4-text0_0-childScope0_3-uid"
>
  1
</label>
<input
  id="sM_-childScope0_5-4-text0_0-childScope0_3-uid"
/>
<label
  for="sM_-childScope0_5-5-text0_0-childScope0_4-uid"
>
  0
</label>
<input
  id="sM_-childScope0_5-5-text0_0-childScope0_4-uid"
/>
```

# Update check

# Update `{"items":["c"],"record":{"b":2,"c":3},"end":2}`
```html
<label
  for="sM_-childScope0_5-0-text0_0-childScope0_1-uid"
>
  c
</label>
<input
  id="sM_-childScope0_5-0-text0_0-childScope0_1-uid"
/>
<label
  for="sM_-childScope0_5-1-text0_0-childScope0_2-uid"
>
  b
</label>
<input
  id="sM_-childScope0_5-1-text0_0-childScope0_2-uid"
/>
<label
  for="sM_-childScope0_5-2-text0_0-childScope0_2-uid"
>
  c
</label>
<input
  id="sM_-childScope0_5-2-text0_0-childScope0_2-uid"
/>
<label
  for="sM_-childScope0_5-3-text0_0-childScope0_3-uid"
>
  0
</label>
<input
  id="sM_-childScope0_5-3-text0_0-childScope0_3-uid"
/>
<label
  for="sM_-childScope0_5-4-text0_0-childScope0_3-uid"
>
  1
</label>
<input
  id="sM_-childScope0_5-4-text0_0-childScope0_3-uid"
/>
<label
  for="sM_-childScope0_5-5-text0_0-childScope0_3-uid"
>
  2
</label>
<input
  id="sM_-childScope0_5-5-text0_0-childScope0_3-uid"
/>
<label
  for="sM_-childScope0_5-6-text0_0-childScope0_4-uid"
>
  0
</label>
<input
  id="sM_-childScope0_5-6-text0_0-childScope0_4-uid"
/>
<label
  for="sM_-childScope0_5-7-text0_0-childScope0_4-uid"
>
  1
</label>
<input
  id="sM_-childScope0_5-7-text0_0-childScope0_4-uid"
/>
```
## Change
```
REMOVE: #sM_-childScope0_5-1-text0_0-childScope0_1-uid
REMOVE: #sM_-childScope0_5-5-text0_0-childScope0_4-uid
REMOVE: label
REMOVE: label
UPDATE: label:nth-of-type(1)::text "a" => "c"
INSERT: label:nth-of-type(2), #sM_-childScope0_5-1-text0_0-childScope0_2-uid
UPDATE: label:nth-of-type(2)[for] null => "sM_-childScope0_5-1-text0_0-childScope0_2-uid"
UPDATE: label:nth-of-type(2)::text " " => "b"
UPDATE: #sM_-childScope0_5-1-text0_0-childScope0_2-uid[id] null => "sM_-childScope0_5-1-text0_0-childScope0_2-uid"
UPDATE: label:nth-of-type(3)::text "a" => "c"
INSERT: label:nth-of-type(6), #sM_-childScope0_5-5-text0_0-childScope0_3-uid
UPDATE: label:nth-of-type(6)[for] null => "sM_-childScope0_5-5-text0_0-childScope0_3-uid"
UPDATE: label:nth-of-type(6)::text " " => "2"
UPDATE: #sM_-childScope0_5-5-text0_0-childScope0_3-uid[id] null => "sM_-childScope0_5-5-text0_0-childScope0_3-uid"
INSERT: label:nth-of-type(7), #sM_-childScope0_5-6-text0_0-childScope0_4-uid
UPDATE: label:nth-of-type(7)[for] null => "sM_-childScope0_5-6-text0_0-childScope0_4-uid"
UPDATE: label:nth-of-type(7)::text " " => "0"
UPDATE: #sM_-childScope0_5-6-text0_0-childScope0_4-uid[id] null => "sM_-childScope0_5-6-text0_0-childScope0_4-uid"
INSERT: label:nth-of-type(8), #sM_-childScope0_5-7-text0_0-childScope0_4-uid
UPDATE: label:nth-of-type(8)[for] null => "sM_-childScope0_5-7-text0_0-childScope0_4-uid"
UPDATE: label:nth-of-type(8)::text " " => "1"
UPDATE: #sM_-childScope0_5-7-text0_0-childScope0_4-uid[id] null => "sM_-childScope0_5-7-text0_0-childScope0_4-uid"
```

# Update check
