# Render `{"show":false,"label":"a","promise":{}}`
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

# Update `{"show":true,"label":"L","promise":{}}`

# Update `{"show":true,"label":"M","promise":{}}`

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
<p>
  settled
</p>
<button
  class="inc"
>
  M:M:settled
</button>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "settled"
INSERT: .inc
UPDATE: .inc::text@0 "" => "M"
UPDATE: .inc::text@2 "" => "M"
UPDATE: .inc::text@4 "" => "settled"
```

# Update
```js
document.querySelector("button.inc").click();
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
  settled
</p>
<button
  class="inc"
>
  M!:M:settled
</button>
```
## Change
```
UPDATE: .inc::text@0 "M" => "M!"
```
