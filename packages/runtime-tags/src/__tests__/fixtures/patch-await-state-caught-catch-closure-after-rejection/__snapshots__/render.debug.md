# Render `{"reject":false,"fail":false,"label":"a","promise":{}}`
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
<p>
  a
</p>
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
<p>
  a
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"reject":false,"fail":true,"label":"L","promise":{}}`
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
REMOVE: p
```

# Update `{"reject":true,"fail":true,"label":"X","promise":{}}`
## Console
```
ERROR Error: client
```

## Patch rejected (navigate)

# Update `{"reject":false,"fail":true,"label":"M","promise":{}}`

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
<b>
  M:settled
</b>
```
## Change
```
INSERT: b
UPDATE: b::text@0 "" => "M"
UPDATE: b::text@0 "L" => "M"
UPDATE: b::text@2 "" => "settled"
```

# Update showsLatestLabelOnce
