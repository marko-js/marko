# Render `{"promise":{},"json":"{\"v\":1}"}`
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

# Update `{"promise":{},"json":"bad"}`
```html
<button
  class="swap"
>
  swap
</button>
<em>
  SyntaxError
</em>
<i>
  a
</i>
<p>
  a
</p>
```
## Change
```
REMOVE: b
INSERT: em, i
UPDATE: i::text " " => "a"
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
  SyntaxError
</em>
<i>
  swapped
</i>
<p>
  swapped
</p>
```
## Change
```
UPDATE: i::text "a" => "swapped"
UPDATE: p::text "a" => "swapped"
```
