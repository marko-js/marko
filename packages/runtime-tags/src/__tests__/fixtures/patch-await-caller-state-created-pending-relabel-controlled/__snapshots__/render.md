# Render `{"show":false,"label":"a","on":false,"promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
  disabled=""
>
  settle
</button>
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"label":"L","on":false,"promise":{}}`

# Update `{"show":true,"label":"M","on":true,"promise":{}}`

# Update
```js
document.querySelector("button.settle").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<input
  class="v"
  value="M"
/>
<input
  checked=""
  class="c"
  type="checkbox"
/>
<p>
  settled
</p>
```
## Change
```
INSERT: .v, .c, p
UPDATE: .v[value] "L" => "M"
UPDATE: .v[value] null => "M"
UPDATE: .c[checked] null => ""
UPDATE: p::text " " => "settled"
```

# Update controls
