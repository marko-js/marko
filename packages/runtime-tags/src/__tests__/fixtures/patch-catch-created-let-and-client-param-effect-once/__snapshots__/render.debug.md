# Render `{"msg":"m1"}`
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

# Update `{"msg":"m1","error":"x"}`
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  0
</button>
<em>
  label
</em>
```
## Change
```
REMOVE: p
INSERT: .inc, em
UPDATE: em::text " " => "label"
```
## Console
```
LOG "effect" 0 "label"
```

# Update assertEffectRuns

# Update `{"msg":"m2","error":"x"}`
```html
<button
  class="rename"
>
  rename
</button>
<button
  class="inc"
>
  0
</button>
<em>
  label
</em>
```
## Change
```
REMOVE: .inc
REMOVE: em
INSERT: .inc, em
UPDATE: em::text " " => "label"
```
## Console
```
LOG "effect" 0 "label"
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
  0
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
LOG "effect" 0 "label!"
```

# Update assertEffectRuns
