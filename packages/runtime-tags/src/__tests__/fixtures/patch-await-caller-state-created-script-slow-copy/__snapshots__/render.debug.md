# Render `{"show":false,"promise":{}}`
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
<span>
  static
</span>
<p>
  a
</p>
```
## Change
```
INSERT: span, p
INSERT: span::text("static")
UPDATE: p::text " " => "a"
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
<span>
  static
</span>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
