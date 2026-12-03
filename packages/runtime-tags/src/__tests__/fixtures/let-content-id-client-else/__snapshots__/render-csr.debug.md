# Render `{"show":false,"label":"a"}`
```html
<button>
  x
</button>
<section />
```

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
INSERT: #cM_0, section > label
UPDATE: section > label::text " " => "b"
```

# Update check

# Update
```js
d.querySelector("button")?.click();
```
```html
<button>
  x
</button>
<p>
  none
</p>
```
## Change
```
REMOVE: section
INSERT: p
```

# Update `{"show":false,"label":"c"}`

# Update `{"show":true,"label":"d"}`

# Update check
