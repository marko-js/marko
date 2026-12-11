# Render `{"show":false,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
```
## Change
```
REMOVE: b
INSERT: p, b
UPDATE: p::text " " => "a"
UPDATE: #document-fragment > b::text " " => "a"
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
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
