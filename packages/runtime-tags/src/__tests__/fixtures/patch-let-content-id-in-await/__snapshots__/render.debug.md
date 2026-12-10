# Render `{"show":false,"label":"a","p":{}}`

# Update `{"show":true,"label":"b","p":{"value":"y"}}`
```html
<section>
  <button>
    clear
  </button>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    yb
  </label>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    yb
  </label>
</section>
```
## Change
```
INSERT: section
INSERT: #cM_0, section > label:nth-of-type(1)
UPDATE: section > label:nth-of-type(1)::text@0 "" => "y"
UPDATE: section > label:nth-of-type(1)::text@1 "" => "b"
INSERT: #cM_1, section > label:nth-of-type(2)
UPDATE: section > label:nth-of-type(2)::text@0 "" => "y"
UPDATE: section > label:nth-of-type(2)::text@1 "" => "b"
```

# Update check

# Update `{"show":true,"label":"c","p":{"value":"z"}}`
```html
<section>
  <button>
    clear
  </button>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    zc
  </label>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    zc
  </label>
</section>
```
## Change
```
REMOVE: section > #cM_0
REMOVE: section > #cM_1
REMOVE: section > label
REMOVE: section > label
INSERT: #cM_0, section > label:nth-of-type(1)
INSERT: #cM_1, section > label:nth-of-type(2)
```

# Update check
