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
<button
  class="count"
>
  label: 0
</button>
```
## Change
```
REMOVE: p
INSERT: .count
UPDATE: .count::text " " => "label: 0"
```
## Console
```
LOG "effect" "label: 0"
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
  class="count"
>
  label!: 0
</button>
```
## Change
```
UPDATE: .count::text "label: 0" => "label!: 0"
```
## Console
```
LOG "effect" "label!: 0"
```

# Update assertEffectRuns

# Update
```js
document.querySelector("button.count").click();
```
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="count"
>
  label!: 1
</button>
```
## Change
```
UPDATE: .count::text "label!: 0" => "label!: 1"
```
## Console
```
LOG "effect" "label!: 1"
```

# Update assertEffectRuns
