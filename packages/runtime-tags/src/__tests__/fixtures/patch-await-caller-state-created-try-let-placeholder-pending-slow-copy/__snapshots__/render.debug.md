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

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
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
<em>
  loading
</em>
```
## Change
```
INSERT: em
```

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
  class="m"
>
  settled
</button>
<span>
  settled
</span>
```
## Change
```
REMOVE: em
INSERT: .m, span
```

# Update
```js
document.querySelector("button.m").click();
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
  class="m"
>
  settled!
</button>
<span>
  settled
</span>
```
## Change
```
UPDATE: .m::text "settled" => "settled!"
```
