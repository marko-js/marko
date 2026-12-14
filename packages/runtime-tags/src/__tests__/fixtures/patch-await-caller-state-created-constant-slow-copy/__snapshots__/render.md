# Render `{"show":false,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`

# Update
```js

```

# Update `{"show":true,"promise":{"value":"SECRET_server"}}`
```html
<button
  class="swap"
>
  swap
</button>
<strong>
  static
</strong>
<p>
  a
</p>
```
## Change
```
INSERT: strong, p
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
<strong>
  static
</strong>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
