# Render `{"show":false,"label":"a","rows":[{"id":1}]}`
```html
<button>
  switch
</button>
```

# Update
```js
d.querySelector("button")?.click();
```
```html
<button>
  switch
</button>
<b>
  other
</b>
<b>
  other
</b>
```
## Change
```
INSERT: b:nth-of-type(1)
INSERT: b:nth-of-type(2)
```

# Update `{"show":true,"label":"b","rows":[{"id":1},{"id":2}]}`
```html
<button>
  switch
</button>
<b>
  other
</b>
<b>
  other
</b>
<button>
  switch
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
