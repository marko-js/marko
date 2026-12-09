# Render `{"heading":"provided-heading","items":[{"key":"a","uid":"provided-a"},{"key":"b"}]}`
```html
<h1
  id="provided-heading"
>
  Fields
</h1>
<label
  for="sM_-second"
>
  second
</label>
<input
  id="sM_-second"
/>
<label
  for="provided-a"
>
  a
</label>
<input
  aria-describedby="provided-heading"
  id="provided-a"
/>
<label
  for="sM_-_b_-childScope0_0-uid"
>
  b
</label>
<input
  aria-describedby="provided-heading"
  id="sM_-_b_-childScope0_0-uid"
/>
<label
  for="given"
>
  local
</label>
<input
  id="given"
/>
<button>
  toggle
</button>
```

# Update checkIds

# Update `{"items":[{"key":"b"},{"key":"c","uid":"provided-c"}]}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-second"
>
  second
</label>
<input
  id="sM_-second"
/>
<label
  for="sM_-_b_-childScope0_0-uid"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_0-uid"
/>
<label
  for="provided-c"
>
  c
</label>
<input
  aria-describedby="sM_-heading"
  id="provided-c"
/>
<label
  for="given"
>
  local
</label>
<input
  id="given"
/>
<button>
  toggle
</button>
```
## Change
```
REMOVE: #provided-a
REMOVE: label
UPDATE: #sM_-heading[id] "provided-heading" => "sM_-heading"
UPDATE: #sM_-_b_-childScope0_0-uid[aria-describedby] "provided-heading" => "sM_-heading"
INSERT: label:nth-of-type(3), #provided-c
UPDATE: label:nth-of-type(3)[for] null => "provided-c"
UPDATE: label:nth-of-type(3)::text " " => "c"
UPDATE: #provided-c[aria-describedby] null => "sM_-heading"
UPDATE: #provided-c[id] null => "provided-c"
```

# Update checkIds

# Update
```js
document.querySelector("button").click();
```
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-second"
>
  second
</label>
<input
  id="sM_-second"
/>
<label
  for="sM_-_b_-childScope0_0-uid"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_b_-childScope0_0-uid"
/>
<label
  for="provided-c"
>
  c
</label>
<input
  aria-describedby="sM_-heading"
  id="provided-c"
/>
<label
  for="cM_0"
>
  local
</label>
<input
  id="cM_0"
/>
<button>
  toggle
</button>
```
## Change
```
UPDATE: label:nth-of-type(4)[for] "given" => "cM_0"
UPDATE: #cM_0[id] "given" => "cM_0"
```

# Update checkIds

# Update `{"heading":false,"items":[{"key":"b","uid":"provided-b"},{"key":"c","uid":0}]}`
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-second"
>
  second
</label>
<input
  id="sM_-second"
/>
<label
  for="provided-b"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="provided-b"
/>
<label
  for="sM_-_c_-childScope0_0-uid"
>
  c
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_c_-childScope0_0-uid"
/>
<label
  for="cM_0"
>
  local
</label>
<input
  id="cM_0"
/>
<button>
  toggle
</button>
```
## Change
```
UPDATE: label:nth-of-type(2)[for] "sM_-_b_-childScope0_0-uid" => "provided-b"
UPDATE: #provided-b[id] "sM_-_b_-childScope0_0-uid" => "provided-b"
UPDATE: label:nth-of-type(3)[for] "provided-c" => "sM_-_c_-childScope0_0-uid"
UPDATE: #sM_-_c_-childScope0_0-uid[id] "provided-c" => "sM_-_c_-childScope0_0-uid"
```

# Update checkIds

# Update
```js
document.querySelector("button").click();
```
```html
<h1
  id="sM_-heading"
>
  Fields
</h1>
<label
  for="sM_-second"
>
  second
</label>
<input
  id="sM_-second"
/>
<label
  for="provided-b"
>
  b
</label>
<input
  aria-describedby="sM_-heading"
  id="provided-b"
/>
<label
  for="sM_-_c_-childScope0_0-uid"
>
  c
</label>
<input
  aria-describedby="sM_-heading"
  id="sM_-_c_-childScope0_0-uid"
/>
<label
  for="given"
>
  local
</label>
<input
  id="given"
/>
<button>
  toggle
</button>
```
## Change
```
UPDATE: label:nth-of-type(4)[for] "cM_0" => "given"
UPDATE: #given[id] "cM_0" => "given"
```

# Update checkIds

# Update `{"heading":"provided-heading","items":[{"key":"c"},{"key":"d","uid":false}]}`
```html
<h1
  id="provided-heading"
>
  Fields
</h1>
<label
  for="sM_-second"
>
  second
</label>
<input
  id="sM_-second"
/>
<label
  for="sM_-_c_-childScope0_0-uid"
>
  c
</label>
<input
  aria-describedby="provided-heading"
  id="sM_-_c_-childScope0_0-uid"
/>
<label
  for="sM_-_d_-childScope0_0-uid"
>
  d
</label>
<input
  aria-describedby="provided-heading"
  id="sM_-_d_-childScope0_0-uid"
/>
<label
  for="given"
>
  local
</label>
<input
  id="given"
/>
<button>
  toggle
</button>
```
## Change
```
REMOVE: #provided-b
REMOVE: label
UPDATE: #provided-heading[id] "sM_-heading" => "provided-heading"
UPDATE: #sM_-_c_-childScope0_0-uid[aria-describedby] "sM_-heading" => "provided-heading"
INSERT: label:nth-of-type(3), #sM_-_d_-childScope0_0-uid
UPDATE: label:nth-of-type(3)[for] null => "sM_-_d_-childScope0_0-uid"
UPDATE: label:nth-of-type(3)::text " " => "d"
UPDATE: #sM_-_d_-childScope0_0-uid[aria-describedby] null => "provided-heading"
UPDATE: #sM_-_d_-childScope0_0-uid[id] null => "sM_-_d_-childScope0_0-uid"
```

# Update checkIds
