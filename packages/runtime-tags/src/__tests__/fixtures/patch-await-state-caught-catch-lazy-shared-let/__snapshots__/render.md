# Render `{"fail":false,"label":"a","promise":{}}`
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
<b>
  first:first
</b>
<p>
  a
</p>
```
## Console
```
LOG "first"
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
<b>
  first:first
</b>
<p>
  a
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"fail":true,"label":"L","promise":{}}`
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
  first:first
</b>
```
## Change
```
REMOVE: p
```

# Update `{"fail":true,"label":"M","promise":{}}`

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
  first:first
</b>
<b>
  M:settled
</b>
```
## Change
```
INSERT: b:nth-of-type(2)
UPDATE: b:nth-of-type(2)::text@0 "" => "M"
UPDATE: b:nth-of-type(2)::text@2 "" => "settled"
```
## Console
```
LOG "M"
```

# Update showsLatestLabel
