# Render `{"show":false,"start":1,"promise":{}}`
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

# Update `{"show":true,"start":2,"promise":{}}`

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
<button
  class="inc"
>
  2:settled
</button>
```
## Change
```
INSERT: .inc
UPDATE: .inc::text@0 "" => "2"
UPDATE: .inc::text@2 "" => "settled"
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
<button
  class="inc"
>
  3:settled
</button>
```
## Change
```
UPDATE: .inc::text@0 "2" => "3"
```
