# Render `{"promise":{},"json":"{\"v\":1}","label":"L"}`
```html
<button
  class="swap"
>
  swap
</button>
<b>
  1
</b>
<p>
  a
</p>
```

# Update `{"promise":{"value":"c"},"json":"bad","label":"M"}`
```html
<button
  class="swap"
>
  swap
</button>
<em>
  SyntaxError M
</em>
<i>
  Unexpected token 'b', "bad" is not valid JSON
</i>
<p>
  a
</p>
```
## Change
```
REMOVE: b
INSERT: em, i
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
<em>
  SyntaxError M
</em>
<i>
  Unexpected token 'b', "bad" is not valid JSON
</i>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
