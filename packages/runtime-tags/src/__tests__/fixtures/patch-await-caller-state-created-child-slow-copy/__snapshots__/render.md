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
<i>
  static
</i>
<p>
  a
</p>
```
## Change
```
INSERT: i, p
UPDATE: i::text " " => "static"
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
<i>
  static
</i>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
