# Render `{"show":false,"label":"a"}`

# Update check

# Update `{"show":true,"label":"b"}`
```html
<button>
  x
</button>
<section>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    b
  </label>
</section>
```
## Change
```
INSERT: button
INSERT: section
INSERT: #cM_0, section > label
UPDATE: section > label::text " " => "b"
```

# Update check

# Update `{"show":true,"label":"c"}`
```html
<button>
  x
</button>
<section>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    c
  </label>
</section>
```
## Change
```
UPDATE: section > label::text "b" => "c"
```

# Update check
