# Render `{"rows":[{"id":1}]}`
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
  relay
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  p 1
</label>
```

# Update check

# Update `{"rows":[{"id":1},{"id":2}]}`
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
  relay
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  p 1
</label>
<button>
  clear
</button>
<input
  id="cM_2"
/>
<label
  for="cM_2"
>
  relay
</label>
<input
  id="cM_3"
/>
<label
  for="cM_3"
>
  p 2
</label>
```
## Change
```
INSERT: button:nth-of-type(2), #cM_2, label:nth-of-type(3), #cM_3, label:nth-of-type(4)
```

# Update check
