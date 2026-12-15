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
```html
<button
  class="rename"
>
  rename
</button>
<i>
  y
</i>
<u>
  1:y
</u>
<u>
  2:y
</u>
<div>
  <s>
    y
  </s>
</div>
```
## Change
```
REMOVE: div
REMOVE: i
REMOVE: u
REMOVE: u
INSERT: i, u:nth-of-type(1), u:nth-of-type(2), div
```
## Console
```
LOG "if" "y"
LOG "row text" "1:y"
LOG "row text" "2:y"
LOG "content" "y"
LOG "row" 1 "y"
LOG "row" 2 "y"
```

# Update assertEffectRuns
