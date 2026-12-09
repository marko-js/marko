# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_-1-childScope0_0-text1_0-uid"
  title="a sM_-1-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-1-childScope0_0-text1_0-uid"
>
  a
</label>
<input
  id="sM_-1-childScope0_0-text2_1-uid"
  title="a sM_-1-childScope0_0-text2_1-uid"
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
  title="b sM_-1-childScope0_0-text1_0-uid"
/>
<label
  for="sM_-1-childScope0_0-text1_0-uid"
>
  b
</label>
<input
  id="sM_-1-childScope0_0-text2_1-uid"
  title="b sM_-1-childScope0_0-text2_1-uid"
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
  id="cM_0"
  title="b cM_0"
/>
<label
  for="cM_0"
>
  b
</label>
<input
  id="cM_1"
  title="b cM_1"
/>
<label
  for="cM_1"
>
  b
</label>
```
## Change
```
UPDATE: #sM_-1-childScope0_0-text1_0-uid[title] "a sM_-1-childScope0_0-text1_0-uid" => "b sM_-1-childScope0_0-text1_0-uid"
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: #sM_-1-childScope0_0-text2_1-uid[title] "a sM_-1-childScope0_0-text2_1-uid" => "b sM_-1-childScope0_0-text2_1-uid"
UPDATE: label:nth-of-type(2)::text "a" => "b"
INSERT: button:nth-of-type(2)
INSERT: #cM_0, label:nth-of-type(3)
UPDATE: #cM_0[title] null => "b cM_0"
UPDATE: label:nth-of-type(3)::text " " => "b"
INSERT: #cM_1, label:nth-of-type(4)
UPDATE: #cM_1[title] null => "b cM_1"
UPDATE: label:nth-of-type(4)::text " " => "b"
```

# Update check
