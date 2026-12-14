# Render `{"label":"a"}`
```html
<button>
  clear
</button>
<input
  aria-describedby="sM_UTA sM_UTB"
  id="sM_UTA"
/>
<label
  for="sM_UTA"
>
  a
</label>
<p
  id="sM_UTB"
>
  hint
</p>
<input
  aria-describedby="sM_UUA sM_UUB"
  id="sM_UUA"
/>
<label
  for="sM_UUA"
>
  a
</label>
<p
  id="sM_UUB"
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
  aria-describedby="sM_UTA sM_UTB"
  id="sM_UTA"
/>
<label
  for="sM_UTA"
>
  b
</label>
<p
  id="sM_UTB"
>
  hint
</p>
<input
  aria-describedby="sM_UUA sM_UUB"
  id="sM_UUA"
/>
<label
  for="sM_UUA"
>
  b
</label>
<p
  id="sM_UUB"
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
