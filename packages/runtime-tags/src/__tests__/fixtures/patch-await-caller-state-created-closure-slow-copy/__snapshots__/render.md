# Render `{"show":false,"promise":{}}`
```html
<button
  class="q"
>
  q
</button>
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="q"
>
  q
</button>
<button
  class="swap"
>
  swap
</button>
<span>
  :a
</span>
```
## Change
```
INSERT: span
UPDATE: span::text@1 "" => "a"
```

# Update
```js
document.querySelector("button.q").click();
```

# Update
```js
document.querySelector("button.swap").click();
```
```html
<button
  class="q"
>
  q
</button>
<button
  class="swap"
>
  swap
</button>
<span>
  :swapped
</span>
```
## Change
```
UPDATE: span::text@1 "a" => "swapped"
```
