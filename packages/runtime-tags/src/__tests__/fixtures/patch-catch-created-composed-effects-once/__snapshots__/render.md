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

# Update `{"error":"x"}`
```html
<button
  class="rename"
>
  rename
</button>
<u>
  1
</u>
<u>
  2
</u>
<em>
  Error: x
</em>
<i>
  label
</i>
```
## Change
```
REMOVE: p
INSERT: u:nth-of-type(1), u:nth-of-type(2), em, i
UPDATE: i::text " " => "label"
```
## Console
```
LOG "define" "Error: x"
LOG "row" 1 "Error: x" "label"
LOG "row" 2 "Error: x" "label"
LOG "content" "label"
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
<u>
  1
</u>
<u>
  2
</u>
<em>
  Error: x
</em>
<i>
  label!
</i>
```
## Change
```
UPDATE: i::text "label" => "label!"
```
## Console
```
LOG "row" 1 "Error: x" "label!"
LOG "row" 2 "Error: x" "label!"
LOG "content" "label!"
```

# Update assertEffectRuns

# Update `{"error":"y"}`
```html
<button
  class="rename"
>
  rename
</button>
<u>
  1
</u>
<u>
  2
</u>
<em>
  Error: y
</em>
<i>
  label!
</i>
```
## Change
```
REMOVE: em
REMOVE: i
REMOVE: u
REMOVE: u
INSERT: u:nth-of-type(1), u:nth-of-type(2), em, i
UPDATE: i::text " " => "label!"
```
## Console
```
LOG "define" "Error: y"
LOG "row" 1 "Error: y" "label!"
LOG "row" 2 "Error: y" "label!"
LOG "content" "label!"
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
<u>
  1
</u>
<u>
  2
</u>
<em>
  Error: y
</em>
<i>
  label!!
</i>
```
## Change
```
UPDATE: i::text "label!" => "label!!"
```
## Console
```
LOG "row" 1 "Error: y" "label!!"
LOG "row" 2 "Error: y" "label!!"
LOG "content" "label!!"
```

# Update assertEffectRuns
