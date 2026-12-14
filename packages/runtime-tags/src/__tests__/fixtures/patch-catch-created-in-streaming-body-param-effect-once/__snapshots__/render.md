# Render `{"promise":{"value":"v"}}`
```html
<button
  class="rename"
>
  rename
</button>
loading
```

# Update `{"error":{},"promise":{"value":"v"}}`

# Update
```html
<button
  class="rename"
>
  rename
</button>
<em>
  label
</em>
```
## Change
```
INSERT: p
REMOVE: ::text("loading")
REMOVE: p
INSERT: em
UPDATE: em::text " " => "label"
INSERT: p::text("v")
```
## Console
```
LOG "effect" "label"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.rename").click();
```
```html
<button
  class="rename"
>
  rename
</button>
<em>
  label!
</em>
```
## Change
```
UPDATE: em::text "label" => "label!"
```
## Console
```
LOG "effect" "label!"
```

# Update assertEffectRuns
