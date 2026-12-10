# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_-1-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-1-childScope0_0-text1_0-uid"
>
  a
</label>
<input
  id="sM_-1-childScope0_0-text2_1-uid"
/>
<label
  for="sM_-1-childScope0_0-text2_1-uid"
>
  a
</label>
```

# Update check

# Update `{"label":"b","rows":[{"id":1},{"id":2}]}`
```html
<button>
  clear
</button>
<input
  id="sM_-1-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-1-childScope0_0-text1_0-uid"
>
  b
</label>
<input
  id="sM_-1-childScope0_0-text2_1-uid"
/>
<label
  for="sM_-1-childScope0_0-text2_1-uid"
>
  b
</label>
<button>
  clear
</button>
<input
  id="sM_-2-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-2-childScope0_0-text1_0-uid"
>
  b
</label>
<input
  id="sM_-2-childScope0_0-text2_1-uid"
/>
<label
  for="sM_-2-childScope0_0-text2_1-uid"
>
  b
</label>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: label:nth-of-type(2)::text "a" => "b"
INSERT: button:nth-of-type(2), #sM_-2-childScope0_0-text1_0-uid, label:nth-of-type(3), #sM_-2-childScope0_0-text2_1-uid, label:nth-of-type(4)
```

# Update check

# Update `{"label":"c","rows":[{"id":1},{"id":2},{"id":3}]}`
```html
<button>
  clear
</button>
<input
  id="sM_-1-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-1-childScope0_0-text1_0-uid"
>
  c
</label>
<input
  id="sM_-1-childScope0_0-text2_1-uid"
/>
<label
  for="sM_-1-childScope0_0-text2_1-uid"
>
  c
</label>
<button>
  clear
</button>
<input
  id="sM_-2-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-2-childScope0_0-text1_0-uid"
>
  c
</label>
<input
  id="sM_-2-childScope0_0-text2_1-uid"
/>
<label
  for="sM_-2-childScope0_0-text2_1-uid"
>
  c
</label>
<button>
  clear
</button>
<input
  id="sM_-3-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-3-childScope0_0-text1_0-uid"
>
  c
</label>
<input
  id="sM_-3-childScope0_0-text2_1-uid"
/>
<label
  for="sM_-3-childScope0_0-text2_1-uid"
>
  c
</label>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "b" => "c"
UPDATE: label:nth-of-type(2)::text "b" => "c"
UPDATE: label:nth-of-type(3)::text "b" => "c"
UPDATE: label:nth-of-type(4)::text "b" => "c"
INSERT: button:nth-of-type(3), #sM_-3-childScope0_0-text1_0-uid, label:nth-of-type(5), #sM_-3-childScope0_0-text2_1-uid, label:nth-of-type(6)
```

# Update check
