# Render
```html
<button>
  toggle
</button>
<label
  for="sM_1"
>
  a
</label>
<input
  id="sM_1"
/>
<label
  for="sM_2"
>
  b
</label>
<input
  id="sM_2"
/>
<input
  id="sM_3"
/>
<label
  for="sM_3"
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
  id="sM_3"
/>
<label
  for="sM_3"
>
  own
</label>
```
## Change
```
REMOVE: #sM_1
REMOVE: #sM_2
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
  id="sM_3"
/>
<label
  for="sM_3"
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
