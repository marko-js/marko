# Render `{"show":false,"start":1,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"start":2,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="inc"
>
  2:a
</button>
```
## Change
```
INSERT: .inc
UPDATE: .inc::text@0 "" => "2"
UPDATE: .inc::text@2 "" => "a"
```

# Update
```js
document.querySelector("button.inc").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="inc"
>
  3:a
</button>
```
## Change
```
UPDATE: .inc::text@0 "2" => "3"
```

# Update
```js
document.querySelector("button.swap").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="inc"
>
  3:swapped
</button>
```
## Change
```
UPDATE: .inc::text@2 "a" => "swapped"
```
