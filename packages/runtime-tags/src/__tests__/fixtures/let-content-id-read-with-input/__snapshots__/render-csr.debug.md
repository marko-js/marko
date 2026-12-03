# Render `{"label":"a"}`
```html
<button>
  clear
</button>
<input
  id="cM_0"
  title="a cM_0"
/>
<label
  for="cM_0"
>
  a
</label>
<input
  id="cM_1"
  title="a cM_1"
/>
<label
  for="cM_1"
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
UPDATE: #cM_0[title] "a cM_0" => "b cM_0"
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: #cM_1[title] "a cM_1" => "b cM_1"
UPDATE: label:nth-of-type(2)::text "a" => "b"
```

# Update check
