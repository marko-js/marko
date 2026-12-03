# Render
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
  id="cM_2"
/>
<label
  for="cM_2"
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
  id="cM_2"
/>
<label
  for="cM_2"
>
  own
</label>
```
## Change
```
REMOVE: #cM_0
REMOVE: #cM_1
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
  for="cM_3"
>
  a
</label>
<input
  id="cM_3"
/>
<label
  for="cM_4"
>
  b
</label>
<input
  id="cM_4"
/>
<input
  id="cM_2"
/>
<label
  for="cM_2"
>
  own
</label>
```
## Change
```
INSERT: label:nth-of-type(1), #cM_3
UPDATE: label:nth-of-type(1)::text " " => "a"
INSERT: label:nth-of-type(2), #cM_4
UPDATE: label:nth-of-type(2)::text " " => "b"
```

# Update checkIds
