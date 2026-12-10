# Render `{"label":"a"}`
```html
<button>
  clear
</button>
<input
  id="sM_-childScope0_1-text1_0-uid"
  title="a sM_-childScope0_1-text1_0-uid"
/>
<label
  for="sM_-childScope0_1-text1_0-uid"
>
  a
</label>
<input
  id="sM_-childScope0_1-text2_1-uid"
  title="a sM_-childScope0_1-text2_1-uid"
/>
<label
  for="sM_-childScope0_1-text2_1-uid"
>
  a
</label>
```

# Update check

# Update `{"label":"b"}`
```html
<button>
  clear
</button>
<input
  id="sM_-childScope0_1-text1_0-uid"
  title="b sM_-childScope0_1-text1_0-uid"
/>
<label
  for="sM_-childScope0_1-text1_0-uid"
>
  b
</label>
<input
  id="sM_-childScope0_1-text2_1-uid"
  title="b sM_-childScope0_1-text2_1-uid"
/>
<label
  for="sM_-childScope0_1-text2_1-uid"
>
  b
</label>
```
## Change
```
UPDATE: #sM_-childScope0_1-text1_0-uid[title] "a sM_-childScope0_1-text1_0-uid" => "b sM_-childScope0_1-text1_0-uid"
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: #sM_-childScope0_1-text2_1-uid[title] "a sM_-childScope0_1-text2_1-uid" => "b sM_-childScope0_1-text2_1-uid"
UPDATE: label:nth-of-type(2)::text "a" => "b"
```

# Update check
