# Render `{"show":false,"flag":false,"promise":{}}`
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

# Update `{"show":true,"flag":true,"promise":{}}`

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
```
## Change
```
INSERT: .m
UPDATE: .m::text " " => "settled"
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
```
## Change
```
UPDATE: .m::text "settled" => "settled!"
```
