# Render `{"promise":{},"$global":{"brand":"acme","serializedGlobals":["brand"]}}`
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
  acme:a
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "acme:a"
```

# Update assertParagraphText

# Update `{"promise":{},"$global":{"brand":"bmce","serializedGlobals":["brand"]}}`

# Update assertParagraphText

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
  acme:swapped
</p>
```
## Change
```
UPDATE: p::text "acme:a" => "acme:swapped"
```

# Update assertParagraphText

# Update `{"promise":{},"$global":{"brand":"cmce","serializedGlobals":["brand"]}}`

# Update assertParagraphText
