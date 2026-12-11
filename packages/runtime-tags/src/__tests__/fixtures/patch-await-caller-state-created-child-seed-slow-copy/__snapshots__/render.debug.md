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
  class="press"
>
  press
</button>
<p>
  a
</p>
```
## Change
```
INSERT: .press, p
UPDATE: p::text " " => "a"
```

# Update
```js
document.querySelector("button.press").click();
```
```html
<button
  class="swap"
>
  swap
</button>
<button
  class="press"
>
  pressed:undefined
</button>
<p>
  a
</p>
```
## Change
```
REMOVE: .press::text("press")
INSERT: .press::text("pressed:undefined")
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
  class="press"
>
  pressed:undefined
</button>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
