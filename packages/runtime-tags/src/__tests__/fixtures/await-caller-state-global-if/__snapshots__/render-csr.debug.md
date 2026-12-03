# Render `{"promise":{},"$global":{"flag":false,"serializedGlobals":["flag"]}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update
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
INSERT: p
UPDATE: p::text " " => "a"
```

# Update `{"promise":{},"$global":{"flag":true,"serializedGlobals":["flag"]}}`

# Update assertTextAndFlag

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

# Update assertTextAndFlag

# Update `{"promise":{},"$global":{"flag":false,"serializedGlobals":["flag"]}}`

# Update assertTextAndFlag
