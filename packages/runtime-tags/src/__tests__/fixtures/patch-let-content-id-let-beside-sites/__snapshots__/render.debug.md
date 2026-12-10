# Render `{"show":false,"label":"a"}`

# Update check

# Update `{"show":true,"label":"b"}`
```html
<button>
  x
</button>
<button>
  clear
</button>
<input
  id="cM_2"
/>
<label
  for="cM_2"
>
  b
</label>
<p>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    b
  </label>
</p>
<p>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    b
  </label>
</p>
```
## Change
```
INSERT: button:nth-of-type(1), button:nth-of-type(2), #cM_2, label, p:nth-of-type(1), p:nth-of-type(2)
UPDATE: label::text " " => "b"
UPDATE: p:nth-of-type(1) > label::text " " => "b"
UPDATE: p:nth-of-type(2) > label::text " " => "b"
```

# Update check

# Update `{"show":true,"label":"c"}`
```html
<button>
  x
</button>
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
<p>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    c
  </label>
</p>
<p>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    c
  </label>
</p>
```
## Change
```
UPDATE: label::text "b" => "c"
UPDATE: p:nth-of-type(1) > label::text "b" => "c"
UPDATE: p:nth-of-type(2) > label::text "b" => "c"
```

# Update check

# Update
```js
d.querySelectorAll("button")[1]?.click();
```
```html
<button>
  x
</button>
<button>
  clear
</button>
<p>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    c
  </label>
</p>
<p>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    c
  </label>
</p>
```
## Change
```
REMOVE: #cM_2
REMOVE: label
```

# Update `{"show":true,"label":"d"}`
```html
<button>
  x
</button>
<button>
  clear
</button>
<p>
  <input
    id="cM_0"
  />
  <label
    for="cM_0"
  >
    d
  </label>
</p>
<p>
  <input
    id="cM_1"
  />
  <label
    for="cM_1"
  >
    d
  </label>
</p>
```
## Change
```
UPDATE: p:nth-of-type(1) > label::text "c" => "d"
UPDATE: p:nth-of-type(2) > label::text "c" => "d"
```

# Update check
