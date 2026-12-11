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
<p>
  static:a
</p>
```
## Change
```
INSERT: ::text("loading")
REMOVE: ::text("loading")
INSERT: p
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
