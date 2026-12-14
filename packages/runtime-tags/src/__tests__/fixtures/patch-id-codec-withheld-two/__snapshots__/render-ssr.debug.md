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
<button>
  toggle
</button>
<label
  for="sM_-childScope1_1-text0_0-uid-1"
>
  old sM_-childScope1_1-text0_0-uid-1
</label>
<input
  id="sM_-childScope1_1-text0_0-uid-1"
  title="old sM_-childScope1_1-text0_0-uid-1"
/>
```

# Update check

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
<button>
  toggle
</button>
<label
  for="sM_-childScope1_1-text0_0-uid-1"
>
  next sM_-childScope1_1-text0_0-uid-1
</label>
<input
  id="sM_-childScope1_1-text0_0-uid-1"
  title="next sM_-childScope1_1-text0_0-uid-1"
/>
```
## Change
```
UPDATE: label:nth-of-type(1)::text "old sM_-childScope0_0-text0_0-uid" => "next sM_-childScope0_0-text0_0-uid"
UPDATE: #sM_-childScope0_0-text0_0-uid[title] "old sM_-childScope0_0-text0_0-uid" => "next sM_-childScope0_0-text0_0-uid"
UPDATE: label:nth-of-type(2)::text "old sM_-childScope1_1-text0_0-uid-1" => "next sM_-childScope1_1-text0_0-uid-1"
UPDATE: #sM_-childScope1_1-text0_0-uid-1[title] "old sM_-childScope1_1-text0_0-uid-1" => "next sM_-childScope1_1-text0_0-uid-1"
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
REMOVE: #sM_-childScope0_0-text0_0-uid
REMOVE: #sM_-childScope1_1-text0_0-uid-1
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
