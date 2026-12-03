# Render `{"items":[{"key":"a","on":true},{"key":"b","on":false}]}`
```html
<p>
  <label
    for="cM_0"
  >
    attr
  </label>
  <input
    id="cM_0"
  />
</p>
<p>
  <label
    for="cM_2"
  >
    body
  </label>
  <input
    id="cM_2"
  />
</p>
<p>
  <label
    for="cM_3"
  >
    body
  </label>
  <input
    id="cM_3"
  />
</p>
<div>
  <label
    for="cM_1"
  >
    attr
  </label>
  <input
    id="cM_1"
  />
</div>
<div>
  <label
    for="cM_4"
  >
    body
  </label>
  <input
    id="cM_4"
  />
</div>
<div>
  <label
    for="cM_5"
  >
    body
  </label>
  <input
    id="cM_5"
  />
</div>
```

# Update checkIds

# Update `{"items":[{"key":"b","on":false},{"key":"c","on":true}]}`
```html
<div>
  <label
    for="cM_6"
  >
    attr
  </label>
  <input
    id="cM_6"
  />
</div>
<div>
  <label
    for="cM_9"
  >
    body
  </label>
  <input
    id="cM_9"
  />
</div>
<div>
  <label
    for="cM_8"
  >
    body
  </label>
  <input
    id="cM_8"
  />
</div>
<p>
  <label
    for="cM_7"
  >
    attr
  </label>
  <input
    id="cM_7"
  />
</p>
<p>
  <label
    for="cM_b"
  >
    body
  </label>
  <input
    id="cM_b"
  />
</p>
<p>
  <label
    for="cM_a"
  >
    body
  </label>
  <input
    id="cM_a"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: div
REMOVE: div
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: div:nth-of-type(1)
INSERT: div:nth-of-type(2)
INSERT: div:nth-of-type(2) > label, #cM_9
INSERT: div:nth-of-type(3)
INSERT: div:nth-of-type(3) > label, #cM_8
INSERT: p:nth-of-type(1)
INSERT: p:nth-of-type(2)
INSERT: p:nth-of-type(2) > label, #cM_b
INSERT: p:nth-of-type(3)
INSERT: p:nth-of-type(3) > label, #cM_a
```

# Update checkIds

# Update `{"items":[{"key":"c","on":true}]}`
```html
<p>
  <label
    for="cM_c"
  >
    attr
  </label>
  <input
    id="cM_c"
  />
</p>
<p>
  <label
    for="cM_e"
  >
    body
  </label>
  <input
    id="cM_e"
  />
</p>
<p>
  <label
    for="cM_d"
  >
    body
  </label>
  <input
    id="cM_d"
  />
</p>
```
## Change
```
REMOVE: div
REMOVE: div
REMOVE: div
REMOVE: p
REMOVE: p
REMOVE: p
INSERT: p:nth-of-type(1)
INSERT: p:nth-of-type(2)
INSERT: p:nth-of-type(2) > label, #cM_e
INSERT: p:nth-of-type(3)
INSERT: p:nth-of-type(3) > label, #cM_d
```

# Update checkIds
