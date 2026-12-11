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
<button
  class="count"
>
   
</button>
<em>
  :a
</em>
```
## Change
```
INSERT: .count, em
UPDATE: em::text@1 "" => "a"
```

# Update
```js
document.querySelector("button.count").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="count"
/>
<em>
  :a
</em>
```
## Change
```
UPDATE: .count::text " " => ""
```
## Console
```
WARN "Text content of `NaN` renders as nothing; convert it to a string or number to render it."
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
<button
  class="count"
/>
<em>
  :swapped
</em>
```
## Change
```
UPDATE: em::text@1 "a" => "swapped"
```
