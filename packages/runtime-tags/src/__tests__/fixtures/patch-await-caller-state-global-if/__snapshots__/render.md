# Render `{"promise":{},"$global":{"flag":false,"serializedGlobals":["flag"]}}`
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

# Update `{"promise":{},"$global":{"flag":true,"serializedGlobals":["flag"]}}`
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
<b>
  on
</b>
```
## Change
```
INSERT: b
```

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
<b>
  on
</b>
```
## Change
```
UPDATE: p::text "a" => "swapped"
```

# Update assertTextAndFlag

# Update `{"promise":{},"$global":{"flag":false,"serializedGlobals":["flag"]}}`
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
REMOVE: b
```

# Update assertTextAndFlag
