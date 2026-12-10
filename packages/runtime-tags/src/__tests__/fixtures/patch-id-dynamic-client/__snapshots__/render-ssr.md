# Render
```html
<button>
  toggle
</button>
<label
  for="sM_TA"
>
  a
</label>
<input
  id="sM_TA"
/>
<label
  for="sM_UA"
>
  b
</label>
<input
  id="sM_UA"
/>
<input
  id="sM_A"
/>
<label
  for="sM_A"
>
  own
</label>
```

# Update checkIds

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<input
  id="sM_A"
/>
<label
  for="sM_A"
>
  own
</label>
```
## Change
```
REMOVE: #sM_TA
REMOVE: #sM_UA
REMOVE: label
REMOVE: label
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<label
  for="cM_0"
>
  a
</label>
<input
  id="cM_0"
/>
<label
  for="cM_1"
>
  b
</label>
<input
  id="cM_1"
/>
<input
  id="sM_A"
/>
<label
  for="sM_A"
>
  own
</label>
```
## Change
```
INSERT: label:nth-of-type(1), #cM_0
UPDATE: label:nth-of-type(1)::text " " => "a"
INSERT: label:nth-of-type(2), #cM_1
UPDATE: label:nth-of-type(2)::text " " => "b"
```

# Update checkIds
