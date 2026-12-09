# Render `{"items":[1,2]}`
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

# Update `{"items":[1,2],"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<b>
  x
</b>
<em>
  1
</em>
<em>
  2
</em>
```
## Change
```
REMOVE: p
INSERT: b, em:nth-of-type(1), em:nth-of-type(2)
```
## Console
```
LOG "effect" 1 "label"
LOG "effect" 2 "label"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.rename").click();
```
## Console
```
LOG "effect" 1 "label!"
LOG "effect" 2 "label!"
```

# Update assertEffectRuns
