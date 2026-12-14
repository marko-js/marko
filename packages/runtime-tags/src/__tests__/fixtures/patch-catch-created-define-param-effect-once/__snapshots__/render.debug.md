# Render
```html
<button
  class="rename"
>
  rename
</button>
<p>
  ok
</p>
```

# Update `{"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<em>
  x
</em>
```
## Change
```
REMOVE: p
INSERT: em
```
## Console
```
LOG "effect" "x" "label"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.rename").click();
```
## Console
```
LOG "effect" "x" "label!"
```

# Update assertEffectRuns
