# Render `{"label":"a","rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1"
/>
<label
  for="sM_1"
>
  a
</label>
<input
  id="sM_2"
/>
<label
  for="sM_2"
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
REMOVE: #sM_1
REMOVE: #sM_2
REMOVE: label
REMOVE: label
```
