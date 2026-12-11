# Render `{"show":false,"fail":false,"label":"a","promise":{}}`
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
  ok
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
  ok
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"fail":false,"label":"L","promise":{}}`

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
<i>
  L:settled
</i>
<p>
  ok
</p>
```
## Change
```
INSERT: i
UPDATE: i::text@0 "" => "L"
UPDATE: i::text@2 "" => "settled"
```

# Update `{"show":true,"fail":true,"label":"M","promise":{}}`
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
<i>
  L:settled
</i>
<b>
  M:settled
</b>
```
## Change
```
REMOVE: p
INSERT: b
UPDATE: b::text@0 "" => "M"
UPDATE: b::text@2 "" => "settled"
```
