# Render `{"show":false,"label":"a"}`
```html
<h1>
  A branch that waits on a settled promise
</h1>
```

# Update check

# Update `{"show":true,"label":"b"}`
```html
<h1>
  A branch that waits on a settled promise
</h1>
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
