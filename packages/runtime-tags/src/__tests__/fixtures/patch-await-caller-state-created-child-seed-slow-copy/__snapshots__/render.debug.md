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
const button = document.querySelector("button.press");
if (button) {
  button.click();
  if (button.textContent !== "pressed:static")
    throw new Error("Uninitialized child was clickable");
  button.textContent = "press";
}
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
  pressed:static
</button>
<p>
  a
</p>
```
## Change
```
REMOVE: .press::text("press")
INSERT: .press::text("pressed:static")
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
  pressed:static
</button>
<p>
  swapped
</p>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```
