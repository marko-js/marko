# Render `{"items":[{"promise":{"value":"a"}},{"promise":{"value":"b"}}]}`
```html
<label
  for="sM_-0-childScope0_0-uid"
>
  before
</label>
<input
  id="sM_-0-childScope0_0-uid"
/>
```

# Update
```html
<label
  for="sM_-0-childScope0_0-uid"
>
  before
</label>
<input
  id="sM_-0-childScope0_0-uid"
/>
<label
  for="sM_-0-childScope0_1-uid"
>
  a
</label>
<input
  id="sM_-0-childScope0_1-uid"
/>
<label
  for="sM_-1-childScope0_0-uid"
>
  before
</label>
<input
  id="sM_-1-childScope0_0-uid"
/>
```
## Change
```
INSERT: label:nth-of-type(2)
INSERT: label:nth-of-type(2)::text("a")
INSERT: #sM_-0-childScope0_1-uid
INSERT: label:nth-of-type(3)
INSERT: label:nth-of-type(3)::text("before")
INSERT: #sM_-1-childScope0_0-uid
```

# Update check

# Update
```html
<label
  for="sM_-0-childScope0_0-uid"
>
  before
</label>
<input
  id="sM_-0-childScope0_0-uid"
/>
<label
  for="sM_-0-childScope0_1-uid"
>
  a
</label>
<input
  id="sM_-0-childScope0_1-uid"
/>
<label
  for="sM_-1-childScope0_0-uid"
>
  before
</label>
<input
  id="sM_-1-childScope0_0-uid"
/>
<label
  for="sM_-1-childScope0_1-uid"
>
  b
</label>
<input
  id="sM_-1-childScope0_1-uid"
/>
```
## Change
```
INSERT: label:nth-of-type(4)
INSERT: label:nth-of-type(4)::text("b")
INSERT: #sM_-1-childScope0_1-uid
```

# Update `{"items":[{"promise":{"value":"b"}},{"promise":{"value":"c"}}]}`
```html
<label
  for="sM_-0-childScope0_0-uid"
>
  before
</label>
<input
  id="sM_-0-childScope0_0-uid"
/>
<label
  for="sM_-0-childScope0_1-uid"
>
  b
</label>
<input
  id="sM_-0-childScope0_1-uid"
/>
<label
  for="sM_-1-childScope0_0-uid"
>
  before
</label>
<input
  id="sM_-1-childScope0_0-uid"
/>
<label
  for="sM_-1-childScope0_1-uid"
>
  c
</label>
<input
  id="sM_-1-childScope0_1-uid"
/>
```
## Change
```
REMOVE: #sM_-0-childScope0_1-uid
REMOVE: #sM_-1-childScope0_1-uid
REMOVE: label
REMOVE: label
INSERT: label:nth-of-type(2), #sM_-0-childScope0_1-uid
INSERT: label:nth-of-type(4), #sM_-1-childScope0_1-uid
```

# Update check
