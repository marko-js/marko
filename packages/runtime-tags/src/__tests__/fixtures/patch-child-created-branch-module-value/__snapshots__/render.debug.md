# Render `{"label":"a","show":false}`
```html
<em>
  akm
</em>
<b>
  a
</b>
<button
  class="toggle"
>
  toggle
</button>
<b>
  a
</b>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="hide"
>
  hide
</button>
```

# Update `{"label":"b","show":true}`
```html
<em>
  bkm
</em>
<b>
  b
</b>
<button
  class="toggle"
>
  toggle
</button>
<em>
  bkm
</em>
<b>
  b
</b>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="hide"
>
  hide
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "akm" => "bkm"
UPDATE: b:nth-of-type(1)::text "a" => "b"
INSERT: em:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text "a" => "b"
```

# Update `{"label":"c","show":true}`
```html
<em>
  ckm
</em>
<b>
  c
</b>
<button
  class="toggle"
>
  toggle
</button>
<em>
  ckm
</em>
<b>
  c
</b>
<button
  class="toggle"
>
  toggle
</button>
<button
  class="hide"
>
  hide
</button>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "bkm" => "ckm"
UPDATE: b:nth-of-type(1)::text "b" => "c"
UPDATE: em:nth-of-type(2)::text "bkm" => "ckm"
UPDATE: b:nth-of-type(2)::text "b" => "c"
```
