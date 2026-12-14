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
<p>
  label!
</p>
```
## Change
```
UPDATE: p::text "label" => "label!"
```

# Update `{"error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  label!0
</button>
```
## Change
```
REMOVE: p
INSERT: .inc
UPDATE: .inc::text " " => "label!0"
```
## Console
```
LOG "effect" "label!0"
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
<button
  class="inc"
>
  label!!0
</button>
```
## Change
```
UPDATE: .inc::text "label!0" => "label!!0"
```
## Console
```
LOG "effect" "label!!0"
```

# Update assertEffectRuns
