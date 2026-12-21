# Render `{"label":"a"}`
```html
<em>
  akm
</em>
<em>
  akm
</em>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"label":"b"}`
```html
<em>
  bkm
</em>
<em>
  bkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "akm" => "bkm"
UPDATE: em:nth-of-type(2)::text "akm" => "bkm"
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<em>
  bkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<em>
  bkm
</em>
<em>
  bkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em:nth-of-type(2)
UPDATE: em:nth-of-type(2)::text " " => "bkm"
```

# Update `{"label":"c"}`
```html
<em>
  ckm
</em>
<em>
  ckm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "bkm" => "ckm"
UPDATE: em:nth-of-type(2)::text "bkm" => "ckm"
```
