# Render `{"show":false,"label":"a"}`
```html
<h1>
  Rows that wait on a settled promise
</h1>
```

# Update check

# Update `{"show":true,"label":"b"}`
```html
<h1>
  Rows that wait on a settled promise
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
<section>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    b
  </label>
</section>
```
## Change
```
INSERT: button
INSERT: section:nth-of-type(1)
INSERT: #cM_0, section:nth-of-type(1) > label
UPDATE: section:nth-of-type(1) > label::text " " => "b"
INSERT: section:nth-of-type(2)
INSERT: #cM_1, section:nth-of-type(2) > label
UPDATE: section:nth-of-type(2) > label::text " " => "b"
```

# Update check
