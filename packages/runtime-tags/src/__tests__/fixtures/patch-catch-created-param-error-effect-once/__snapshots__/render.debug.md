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
<b>
  x
</b>
```
## Change
```
REMOVE: p
INSERT: b
```
## Console
```
LOG "effect" "label" "x"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.rename").click();
```
## Console
```
LOG "effect" "label!" "x"
```

# Update assertEffectRuns
