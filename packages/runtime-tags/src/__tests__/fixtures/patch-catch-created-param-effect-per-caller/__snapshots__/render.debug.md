# Render `{"label":"a"}`
```html
<button
  class="rename"
>
  rename
</button>
<p>
  ok
</p>
<p>
  ok
</p>
```

# Update `{"label":"a","error":{}}`
```html
<button
  class="rename"
>
  rename
</button>
<em>
  label
</em>
<em>
  a
</em>
```
## Change
```
REMOVE: p
REMOVE: p
INSERT: em:nth-of-type(1)
UPDATE: em:nth-of-type(1)::text " " => "label"
INSERT: em:nth-of-type(2)
```
## Console
```
LOG "effect" "server" "a"
LOG "effect" "client" "label"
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
<em>
  a
</em>
```
## Change
```
UPDATE: em:nth-of-type(1)::text "label" => "label!"
```
## Console
```
LOG "effect" "client" "label!"
```

# Update assertEffectRuns
