# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1TTTA"
/>
<label
  for="sM_1TTTA"
>
  a
</label>
<input
  id="sM_1TTUA"
/>
<label
  for="sM_1TTUA"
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
  id="sM_1TTTA"
/>
<label
  for="sM_1TTTA"
>
  b
</label>
<input
  id="sM_1TTUA"
/>
<label
  for="sM_1TTUA"
>
  b
</label>
<button>
  clear
</button>
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  b
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  b
</label>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "a" => "b"
UPDATE: label:nth-of-type(2)::text "a" => "b"
INSERT: button:nth-of-type(2)
INSERT: #cM_0, label:nth-of-type(3)
UPDATE: label:nth-of-type(3)::text " " => "b"
INSERT: #cM_1, label:nth-of-type(4)
UPDATE: label:nth-of-type(4)::text " " => "b"
```

# Update check

# Update `{"label":"c","rows":[{"id":1},{"id":2},{"id":3}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1TTTA"
/>
<label
  for="sM_1TTTA"
>
  c
</label>
<input
  id="sM_1TTUA"
/>
<label
  for="sM_1TTUA"
>
  c
</label>
<button>
  clear
</button>
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  c
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  c
</label>
<button>
  clear
</button>
<input
  id="cM_2"
/>
<label
  for="cM_2"
>
  c
</label>
<input
  id="cM_3"
/>
<label
  for="cM_3"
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
INSERT: button:nth-of-type(3)
INSERT: #cM_2, label:nth-of-type(5)
UPDATE: label:nth-of-type(5)::text " " => "c"
INSERT: #cM_3, label:nth-of-type(6)
UPDATE: label:nth-of-type(6)::text " " => "c"
```

# Update check
