# Render `{"items":[{"key":"a"},{"key":"b"}],"on":true,"rows":[{"id":1}]}`
```html
<input
  id="sM_-_a_-uid"
/>
<input
  id="sM_-_b_-uid"
/>
<input
  id="sM_-text1_0-uid-1"
/>
<input
  id="sM_-text2_1-uid-1"
/>
<button>
  clear
</button>
<input
  id="sM_-1-childScope0_2-text1_0-uid-2"
/>
<label
  for="sM_-1-childScope0_2-text1_0-uid-2"
>
  1
</label>
```

# Update check

# Update `{"items":[{"key":"b"},{"key":"a"}],"on":true,"show":true,"rows":[{"id":1},{"id":2}]}`
```html
<input
  id="sM_-_b_-uid"
/>
<label
  for="sM_-_b_-uid"
>
  b
</label>
<input
  id="sM_-_a_-uid"
/>
<label
  for="sM_-_a_-uid"
>
  a
</label>
<input
  id="sM_-text1_0-uid-1"
/>
<label
  for="sM_-text1_0-uid-1"
>
  field
</label>
<input
  id="sM_-text2_1-uid-1"
/>
<label
  for="sM_-text2_1-uid-1"
>
  field
</label>
<button>
  clear
</button>
<input
  id="sM_-1-childScope0_2-text1_0-uid-2"
/>
<label
  for="sM_-1-childScope0_2-text1_0-uid-2"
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
REMOVE: #sM_-_b_-uid
INSERT: #sM_-_b_-uid
INSERT: label:nth-of-type(1)
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(3)
INSERT: label:nth-of-type(4)
INSERT: button:nth-of-type(2)
INSERT: #cM_0, label:nth-of-type(6)
```

# Update check
