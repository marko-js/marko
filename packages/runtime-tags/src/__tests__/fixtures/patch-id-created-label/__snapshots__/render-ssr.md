# Render `{"items":[{"key":"a"},{"key":"b"}],"on":true,"rows":[{"id":1}]}`
```html
<input
  id="sM_gaA"
/>
<input
  id="sM_gbA"
/>
<input
  id="sM_TB"
/>
<input
  id="sM_UB"
/>
<button>
  clear
</button>
<input
  id="sM_1VTC"
/>
<label
  for="sM_1VTC"
>
  1
</label>
```

# Update check

# Update `{"items":[{"key":"b"},{"key":"a"}],"on":true,"show":true,"rows":[{"id":1},{"id":2}]}`
```html
<input
  id="sM_gbA"
/>
<label
  for="sM_gbA"
>
  b
</label>
<input
  id="sM_gaA"
/>
<label
  for="sM_gaA"
>
  a
</label>
<input
  id="sM_TB"
/>
<label
  for="sM_TB"
>
  field
</label>
<input
  id="sM_UB"
/>
<label
  for="sM_UB"
>
  field
</label>
<button>
  clear
</button>
<input
  id="sM_1VTC"
/>
<label
  for="sM_1VTC"
>
  1
</label>
<button>
  clear
</button>
<input
  id="cM_0"
/>
<label
  for="cM_0"
>
  2
</label>
```
## Change
```
REMOVE: #sM_gbA
INSERT: #sM_gbA
INSERT: label:nth-of-type(1)
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(3)
INSERT: label:nth-of-type(4)
INSERT: button:nth-of-type(2)
INSERT: #cM_0, label:nth-of-type(6)
```

# Update check
