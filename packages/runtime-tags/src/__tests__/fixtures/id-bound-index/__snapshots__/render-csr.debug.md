# Render `{"show":false}`
```html
<label
  for="cM_0"
>
  x
</label>
<input
  id="cM_0"
/>
<p>
  x:0
</p>
<label
  for="cM_1"
>
  y
</label>
<input
  id="cM_1"
/>
<p>
  y:0
</p>
```

# Update `{"show":true}`
```html
<label
  for="cM_0"
>
  x
</label>
<input
  id="cM_0"
/>
<p>
  x:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_1"
>
  y
</label>
<input
  id="cM_1"
/>
<p>
  y:0
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
```
## Change
```
INSERT: span:nth-of-type(1), button:nth-of-type(1)
UPDATE: span:nth-of-type(1)::text@5 "" => "0"
INSERT: span:nth-of-type(2), button:nth-of-type(2)
UPDATE: span:nth-of-type(2)::text@5 "" => "0"
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<label
  for="cM_0"
>
  x
</label>
<input
  id="cM_0"
/>
<p>
  x:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
<label
  for="cM_1"
>
  y
</label>
<input
  id="cM_1"
/>
<p>
  y:1
</p>
<span>
  Seen 0
</span>
<button>
  +
</button>
```
## Change
```
UPDATE: p:nth-of-type(1)::text@2 "0" => "1"
UPDATE: p:nth-of-type(2)::text@2 "0" => "1"
```

# Update check
