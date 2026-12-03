# Render `{"label":"a"}`
```html
<button>
  clear
</button>
<input
  aria-describedby="cM_0 cM_1"
  id="cM_0"
/>
<label
  for="cM_0"
>
  a
</label>
<p
  id="cM_1"
>
  hint
</p>
<input
  aria-describedby="cM_2 cM_3"
  id="cM_2"
/>
<label
  for="cM_2"
>
  a
</label>
<p
  id="cM_3"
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
  aria-describedby="cM_0 cM_1"
  id="cM_0"
/>
<label
  for="cM_0"
>
  b
</label>
<p
  id="cM_1"
>
  hint
</p>
<input
  aria-describedby="cM_2 cM_3"
  id="cM_2"
/>
<label
  for="cM_2"
>
  b
</label>
<p
  id="cM_3"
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
