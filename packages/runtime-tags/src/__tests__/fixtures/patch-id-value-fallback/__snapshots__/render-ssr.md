# Render `{"heading":"provided-heading","items":[{"key":"a","uid":"provided-a"},{"key":"b"}]}`
```html
<h1
  id="provided-heading"
>
  Fields
</h1>
<label
  for="sM_B"
>
  second
</label>
<input
  id="sM_B"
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
  for="sM_gbTA"
>
  b
</label>
<input
  aria-describedby="provided-heading"
  id="sM_gbTA"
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
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_B"
>
  second
</label>
<input
  id="sM_B"
/>
<label
  for="sM_gbTA"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbTA"
/>
<label
  for="provided-c"
>
  c
</label>
<input
  aria-describedby="sM_A"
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
UPDATE: #sM_A[id] "provided-heading" => "sM_A"
UPDATE: #sM_gbTA[aria-describedby] "provided-heading" => "sM_A"
INSERT: label:nth-of-type(3), #provided-c
UPDATE: label:nth-of-type(3)[for] null => "provided-c"
UPDATE: label:nth-of-type(3)::text " " => "c"
UPDATE: #provided-c[aria-describedby] null => "sM_A"
UPDATE: #provided-c[id] null => "provided-c"
```

# Update checkIds

# Update
```js
document.querySelector("button").click();
```
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_B"
>
  second
</label>
<input
  id="sM_B"
/>
<label
  for="sM_gbTA"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="sM_gbTA"
/>
<label
  for="provided-c"
>
  c
</label>
<input
  aria-describedby="sM_A"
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
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_B"
>
  second
</label>
<input
  id="sM_B"
/>
<label
  for="provided-b"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="provided-b"
/>
<label
  for="sM_gcTA"
>
  c
</label>
<input
  aria-describedby="sM_A"
  id="sM_gcTA"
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
UPDATE: label:nth-of-type(2)[for] "sM_gbTA" => "provided-b"
UPDATE: #provided-b[id] "sM_gbTA" => "provided-b"
UPDATE: label:nth-of-type(3)[for] "provided-c" => "sM_gcTA"
UPDATE: #sM_gcTA[id] "provided-c" => "sM_gcTA"
```

# Update checkIds

# Update
```js
document.querySelector("button").click();
```
```html
<h1
  id="sM_A"
>
  Fields
</h1>
<label
  for="sM_B"
>
  second
</label>
<input
  id="sM_B"
/>
<label
  for="provided-b"
>
  b
</label>
<input
  aria-describedby="sM_A"
  id="provided-b"
/>
<label
  for="sM_gcTA"
>
  c
</label>
<input
  aria-describedby="sM_A"
  id="sM_gcTA"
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
  for="sM_B"
>
  second
</label>
<input
  id="sM_B"
/>
<label
  for="sM_gcTA"
>
  c
</label>
<input
  aria-describedby="provided-heading"
  id="sM_gcTA"
/>
<label
  for="sM_gdTA"
>
  d
</label>
<input
  aria-describedby="provided-heading"
  id="sM_gdTA"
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
UPDATE: #provided-heading[id] "sM_A" => "provided-heading"
UPDATE: #sM_gcTA[aria-describedby] "sM_A" => "provided-heading"
INSERT: label:nth-of-type(3), #sM_gdTA
UPDATE: label:nth-of-type(3)[for] null => "sM_gdTA"
UPDATE: label:nth-of-type(3)::text " " => "d"
UPDATE: #sM_gdTA[aria-describedby] null => "provided-heading"
UPDATE: #sM_gdTA[id] null => "sM_gdTA"
```

# Update checkIds
