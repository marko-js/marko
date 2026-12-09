# Render `{"label":"a","other":"o"}`
```html
<em>
  akm
</em>
<em>
  okm
</em>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"label":"b","other":"o"}`
```html
<em>
  bkm
</em>
<em>
  okm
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
```

# Update assertTexts

# Update `{"label":"b","other":"p"}`
```html
<em>
  bkm
</em>
<em>
  pkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: em:nth-of-type(2)::text "okm" => "pkm"
```

# Update assertTexts

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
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
  pkm
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em:nth-of-type(1), em:nth-of-type(2)
UPDATE: em:nth-of-type(1)::text " " => "bkm"
UPDATE: em:nth-of-type(2)::text " " => "pkm"
```

# Update `{"label":"c","other":"q"}`
```html
<em>
  ckm
</em>
<em>
  qkm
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
UPDATE: em:nth-of-type(2)::text "pkm" => "qkm"
```

# Update assertTexts
