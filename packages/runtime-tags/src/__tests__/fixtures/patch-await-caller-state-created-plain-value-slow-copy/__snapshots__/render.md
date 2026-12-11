# Render `{"show":false,"promise":"a"}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  static:a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text@0 "" => "static"
UPDATE: p::text@7 "" => "a"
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
<p>
  static:swapped
</p>
```
## Change
```
UPDATE: p::text@7 "a" => "swapped"
```
