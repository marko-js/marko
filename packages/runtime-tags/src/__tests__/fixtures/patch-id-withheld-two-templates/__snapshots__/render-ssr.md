# Render `{"rows":[{"id":1}]}`
```html
<button>
  clear
</button>
<input
  id="sM_1TTTA"
/>
<label
  for="sM_1TTTA"
>
  relay
</label>
<input
  id="sM_1TTUA"
/>
<label
  for="sM_1TTUA"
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
  id="sM_1TTTA"
/>
<label
  for="sM_1TTTA"
>
  relay
</label>
<input
  id="sM_1TTUA"
/>
<label
  for="sM_1TTUA"
>
  p 1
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
  relay
</label>
<input
  id="cM_1"
/>
<label
  for="cM_1"
>
  p 2
</label>
```
## Change
```
INSERT: button:nth-of-type(2)
INSERT: #cM_0, label:nth-of-type(3)
INSERT: #cM_1, label:nth-of-type(4)
```

# Update check
