# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1TTA"
/>
<label
  for="sM_1TTA"
>
  a
</label>
<input
  id="sM_1TUA"
/>
<label
  for="sM_1TUA"
>
  a
</label>
```

# Update check

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  clear
</button>
```
## Change
```
REMOVE: #sM_1TTA
REMOVE: #sM_1TUA
REMOVE: label
REMOVE: label
```

# Update `{"label":"b","rows":[{"id":1},{"id":2}]}`
```html
<button>
  clear
</button>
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
INSERT: button:nth-of-type(2)
INSERT: #cM_0, label:nth-of-type(1)
UPDATE: label:nth-of-type(1)::text " " => "b"
INSERT: #cM_1, label:nth-of-type(2)
UPDATE: label:nth-of-type(2)::text " " => "b"
```

# Update check
