# Render `{"prefix":"old"}`
```html
<button>
  toggle
</button>
<label
  for="sM_TTA"
>
  old sM_TTA
</label>
<input
  id="sM_TTA"
  title="old sM_TTA"
/>
<button>
  toggle
</button>
<label
  for="sM_UTB"
>
  old sM_UTB
</label>
<input
  id="sM_UTB"
  title="old sM_UTB"
/>
```

# Update check

# Update `{"prefix":"next"}`
```html
<button>
  toggle
</button>
<label
  for="sM_TTA"
>
  next sM_TTA
</label>
<input
  id="sM_TTA"
  title="next sM_TTA"
/>
<button>
  toggle
</button>
<label
  for="sM_UTB"
>
  next sM_UTB
</label>
<input
  id="sM_UTB"
  title="next sM_UTB"
/>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "old sM_TTA" => "next sM_TTA"
UPDATE: #sM_TTA[title] "old sM_TTA" => "next sM_TTA"
UPDATE: label:nth-of-type(2)::text "old sM_UTB" => "next sM_UTB"
UPDATE: #sM_UTB[title] "old sM_UTB" => "next sM_UTB"
```

# Update check

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  toggle
</button>
<button>
  toggle
</button>
```
## Change
```
REMOVE: #sM_TTA
REMOVE: #sM_UTB
REMOVE: label
REMOVE: label
```

# Update
```js
for (const button of document.querySelectorAll("button")) button.click();
```
```html
<button>
  toggle
</button>
<label
  for="cM_0"
>
  next cM_0
</label>
<input
  id="cM_0"
  title="next cM_0"
/>
<button>
  toggle
</button>
<label
  for="cM_1"
>
  next cM_1
</label>
<input
  id="cM_1"
  title="next cM_1"
/>
```
## Change
```
INSERT: label:nth-of-type(1), #cM_0
UPDATE: label:nth-of-type(1)::text " " => "next cM_0"
UPDATE: #cM_0[title] null => "next cM_0"
INSERT: label:nth-of-type(2), #cM_1
UPDATE: label:nth-of-type(2)::text " " => "next cM_1"
UPDATE: #cM_1[title] null => "next cM_1"
```

# Update check

# Update `{"prefix":"after"}`
```html
<button>
  toggle
</button>
<label
  for="cM_0"
>
  after cM_0
</label>
<input
  id="cM_0"
  title="after cM_0"
/>
<button>
  toggle
</button>
<label
  for="cM_1"
>
  after cM_1
</label>
<input
  id="cM_1"
  title="after cM_1"
/>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "next cM_0" => "after cM_0"
UPDATE: #cM_0[title] "next cM_0" => "after cM_0"
UPDATE: label:nth-of-type(2)::text "next cM_1" => "after cM_1"
UPDATE: #cM_1[title] "next cM_1" => "after cM_1"
```

# Update check
