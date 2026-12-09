# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1TTA"
  title="a sM_1TTA"
/>
<label
  for="sM_1TTA"
>
  a
</label>
<input
  id="sM_1TUA"
  title="a sM_1TUA"
/>
<label
  for="sM_1TUA"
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
  id="sM_1TTA"
  title="b sM_1TTA"
/>
<label
  for="sM_1TTA"
>
  b
</label>
<input
  id="sM_1TUA"
  title="b sM_1TUA"
/>
<label
  for="sM_1TUA"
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
UPDATE: #sM_1TTA[title] "a sM_1TTA" => "b sM_1TTA"
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: #sM_1TUA[title] "a sM_1TUA" => "b sM_1TUA"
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
