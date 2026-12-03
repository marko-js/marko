# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  a
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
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
REMOVE: #cM_0
REMOVE: #cM_1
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
  id="cM_2"
/>
<label
  for="cM_2"
>
  b
</label>
<input
  id="cM_3"
/>
<label
  for="cM_3"
>
  b
</label>
```
## Change
```
INSERT: button:nth-of-type(2), #cM_2, label:nth-of-type(1), #cM_3, label:nth-of-type(2)
UPDATE: label:nth-of-type(1)::text " " => "b"
UPDATE: label:nth-of-type(2)::text " " => "b"
```

# Update check
