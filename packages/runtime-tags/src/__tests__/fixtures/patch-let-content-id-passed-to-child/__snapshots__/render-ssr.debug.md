# Render `{"label":"a"}`
```html
<button>
  clear
</button>
<input
  aria-describedby="sM_-childScope0_1-text1_0-uid sM_-childScope0_1-text1_0-hint"
  id="sM_-childScope0_1-text1_0-uid"
/>
<label
  for="sM_-childScope0_1-text1_0-uid"
>
  a
</label>
<p
  id="sM_-childScope0_1-text1_0-hint"
>
  hint
</p>
<input
  aria-describedby="sM_-childScope0_1-text2_1-uid sM_-childScope0_1-text2_1-hint"
  id="sM_-childScope0_1-text2_1-uid"
/>
<label
  for="sM_-childScope0_1-text2_1-uid"
>
  a
</label>
<p
  id="sM_-childScope0_1-text2_1-hint"
>
  hint
</p>
```

# Update check

# Update `{"label":"b"}`
```html
<button>
  clear
</button>
<input
  aria-describedby="sM_-childScope0_1-text1_0-uid sM_-childScope0_1-text1_0-hint"
  id="sM_-childScope0_1-text1_0-uid"
/>
<label
  for="sM_-childScope0_1-text1_0-uid"
>
  b
</label>
<p
  id="sM_-childScope0_1-text1_0-hint"
>
  hint
</p>
<input
  aria-describedby="sM_-childScope0_1-text2_1-uid sM_-childScope0_1-text2_1-hint"
  id="sM_-childScope0_1-text2_1-uid"
/>
<label
  for="sM_-childScope0_1-text2_1-uid"
>
  b
</label>
<p
  id="sM_-childScope0_1-text2_1-hint"
>
  hint
</p>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: label:nth-of-type(2)::text "a" => "b"
```

# Update check
