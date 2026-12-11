# Render `{"show":false,"promise":{}}`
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
<button
  class="swap"
>
  swap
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
<button
  class="swap"
>
  swap
</button>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`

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
  class="swap"
>
  swap
</button>
<p>
  static:settled
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "static"
UPDATE: p::text@7 "" => "settled"
```

# Update
```js
document.querySelector("button.swap").click();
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
  class="swap"
>
  swap
</button>
<p>
  static:swapped
</p>
```
## Change
```
UPDATE: p::text@7 "settled" => "swapped"
```
