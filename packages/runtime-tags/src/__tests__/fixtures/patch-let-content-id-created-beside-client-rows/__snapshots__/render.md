# Render `{"show":true,"label":"a"}`
```html
<h1>
  Kept content beside rows
</h1>
<section>
  <input
    id="sM_TTTA"
  />
  <label
    for="sM_TTTA"
  >
    a
  </label>
</section>
<button>
  x
</button>
<section>
  <input
    id="sM_T0UTA"
  />
  <label
    for="sM_T0UTA"
  >
    a
  </label>
</section>
```

# Update check

# Update `{"show":true,"label":"b"}`
```html
<h1>
  Kept content beside rows
</h1>
<section>
  <input
    id="sM_TTTA"
  />
  <label
    for="sM_TTTA"
  >
    b
  </label>
</section>
<button>
  x
</button>
<section>
  <input
    id="sM_T0UTA"
  />
  <label
    for="sM_T0UTA"
  >
    b
  </label>
</section>
```
## Change
```
UPDATE: section:nth-of-type(1) > label::text "a" => "b"
UPDATE: section:nth-of-type(2) > label::text "a" => "b"
```

# Update check

# Update `{"show":false,"label":"c"}`
```html
<h1>
  Kept content beside rows
</h1>
```
## Change
```
REMOVE: button
REMOVE: section
REMOVE: section
```

# Update `{"show":true,"label":"d"}`
```html
<h1>
  Kept content beside rows
</h1>
<section>
  <input
    id="sM_TTTA"
  />
  <label
    for="sM_TTTA"
  >
    d
  </label>
</section>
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
    d
  </label>
</section>
```
## Change
```
INSERT: section:nth-of-type(1), button, section:nth-of-type(2)
UPDATE: section:nth-of-type(2) > label::text " " => "d"
```

# Update check
