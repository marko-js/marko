# Render `{"show":false,"label":"a","promise":{"value":"x"}}`
```html
<h1>
  Rows that wait on a value
</h1>
```

# Update check

# Update `{"show":true,"label":"b","promise":{"value":"y"}}`
```html
<h1>
  Rows that wait on a value
</h1>
<button>
  x
</button>
```
## Change
```
INSERT: button
```

# Update
```html
<h1>
  Rows that wait on a value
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
INSERT: section
INSERT: #cM_0, section > label
UPDATE: section > label::text " " => "b"
```

# Update check

# Update `{"show":false,"label":"c","promise":"z"}`
```html
<h1>
  Rows that wait on a value
</h1>
```
## Change
```
REMOVE: button
REMOVE: section
```

# Update `{"show":true,"label":"d","promise":"z"}`
```html
<h1>
  Rows that wait on a value
</h1>
<button>
  x
</button>
<section>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    d
  </label>
</section>
```
## Change
```
INSERT: button
INSERT: section
INSERT: #cM_1, section > label
UPDATE: section > label::text " " => "d"
```

# Update check

# Update `{"show":true,"label":"e","promise":{"value":"v"}}`

# Update
```html
<h1>
  Rows that wait on a value
</h1>
<button>
  x
</button>
<section>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    e
  </label>
</section>
```
## Change
```
UPDATE: section > label::text "d" => "e"
```

# Update check

# Update `{"show":false,"label":"f","promise":"z"}`
```html
<h1>
  Rows that wait on a value
</h1>
```
## Change
```
REMOVE: button
REMOVE: section
```

# Update `{"show":true,"label":"g","promise":{"value":"w"}}`
```html
<h1>
  Rows that wait on a value
</h1>
<button>
  x
</button>
```
## Change
```
INSERT: button
```

# Update
```html
<h1>
  Rows that wait on a value
</h1>
<button>
  x
</button>
<section>
  <input
    id="cM_2"
  />
  <label
    for="cM_2"
  >
    g
  </label>
</section>
```
## Change
```
INSERT: section
INSERT: #cM_2, section > label
UPDATE: section > label::text " " => "g"
```

# Update check
