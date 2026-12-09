# Render
```html
<button>
  toggle
</button>
<label
  for="sM_-text1_0-uid"
>
  a
</label>
<input
  id="sM_-text1_0-uid"
/>
<label
  for="sM_-text2_1-uid"
>
  b
</label>
<input
  id="sM_-text2_1-uid"
/>
<input
  id="sM_-own"
/>
<label
  for="sM_-own"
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
  id="sM_-own"
/>
<label
  for="sM_-own"
>
  own
</label>
```
## Change
```
REMOVE: #sM_-text1_0-uid
REMOVE: #sM_-text2_1-uid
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
  id="sM_-own"
/>
<label
  for="sM_-own"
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
