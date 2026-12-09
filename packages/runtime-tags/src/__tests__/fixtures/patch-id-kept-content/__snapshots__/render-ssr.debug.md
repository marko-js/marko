# Render `{"prefix":"old"}`
```html
<button>
  toggle
</button>
<label
  for="sM_-childScope0_0-text0_0-uid"
>
  old sM_-childScope0_0-text0_0-uid
</label>
<input
  id="sM_-childScope0_0-text0_0-uid"
  title="old sM_-childScope0_0-text0_0-uid"
/>
```

# Update checkIds

# Update `{"prefix":"next"}`
```html
<button>
  toggle
</button>
<label
  for="sM_-childScope0_0-text0_0-uid"
>
  next sM_-childScope0_0-text0_0-uid
</label>
<input
  id="sM_-childScope0_0-text0_0-uid"
  title="next sM_-childScope0_0-text0_0-uid"
/>
```
## Change
```
UPDATE: label::text "old sM_-childScope0_0-text0_0-uid" => "next sM_-childScope0_0-text0_0-uid"
UPDATE: #sM_-childScope0_0-text0_0-uid[title] "old sM_-childScope0_0-text0_0-uid" => "next sM_-childScope0_0-text0_0-uid"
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
REMOVE: #sM_-childScope0_0-text0_0-uid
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
