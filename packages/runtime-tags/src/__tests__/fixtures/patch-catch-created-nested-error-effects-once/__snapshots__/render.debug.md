# Render
```html
<button
  class="rename"
>
  rename
</button>
<p>
  label
</p>
```

# Update `{"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<i>
  x
</i>
<u>
  1:x
</u>
<u>
  2:x
</u>
<div>
  <s>
    x
  </s>
</div>
```
## Change
```
REMOVE: p
INSERT: i, u:nth-of-type(1), u:nth-of-type(2), div
```
## Console
```
LOG "if" "x"
LOG "row text" "1:x"
LOG "row text" "2:x"
LOG "content" "x"
LOG "row" 1 "x"
LOG "row" 2 "x"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.rename").click();
```

# Update `{"error":{}}`

# Update assertEffectRuns
