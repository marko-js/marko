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
```

# Update checkIds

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
```
## Change
```
UPDATE: label::text "old sM_TTA" => "next sM_TTA"
UPDATE: #sM_TTA[title] "old sM_TTA" => "next sM_TTA"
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
```
## Change
```
REMOVE: #sM_TTA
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
  next cM_0
</label>
<input
  id="cM_0"
  title="next cM_0"
/>
```
## Change
```
INSERT: label, #cM_0
UPDATE: label::text " " => "next cM_0"
UPDATE: #cM_0[title] null => "next cM_0"
```

# Update checkIds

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
```
## Change
```
UPDATE: label::text "next cM_0" => "after cM_0"
UPDATE: #cM_0[title] "next cM_0" => "after cM_0"
```

# Update checkIds
