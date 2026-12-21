# Render `{"show":false,"promise":{},"label":"L"}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update `{"show":true,"promise":{"value":"c"},"label":"L"}`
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
INSERT: #document > html > head > title
INSERT: #document > html > head > title::text("a:L")
INSERT: p
UPDATE: p::text " " => "a"
```

# Update `{"show":true,"promise":{"value":"c"},"label":"M"}`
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
REMOVE: #document > html > head > title::text("a:L")
INSERT: #document > html > head > title::text("a:M")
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
REMOVE: #document > html > head > title::text("a:M")
INSERT: #document > html > head > title::text("swapped:M")
UPDATE: p::text "a" => "swapped"
```
