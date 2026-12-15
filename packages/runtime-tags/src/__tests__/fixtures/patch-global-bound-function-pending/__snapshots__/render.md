# Render `{"label":"K","$global":{"theme":"a","serializedGlobals":["theme"]}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
  disabled=""
>
  settle
</button>
<p>
  0
</p>
```
## Console
```
LOG "direct" "K" "a"
LOG "through function" "Ka"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<p>
  0
</p>
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<p>
  waiting
</p>
```
## Change
```
REMOVE: p
INSERT: p
```

# Update `{"label":"K","$global":{"theme":"b","serializedGlobals":["theme"]}}`

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<p>
  42
</p>
```
## Change
```
REMOVE: p
INSERT: p
```
## Console
```
LOG "direct" "K" "b"
LOG "through function" "Kb"
```

# Update `{"label":"K","$global":{"theme":"c","serializedGlobals":["theme"]}}`
## Console
```
LOG "through function" "Kc"
LOG "direct" "K" "c"
```

# Update
```js
document.querySelector(selector).click();
```

# Update
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<p>
  waiting
</p>
```
## Change
```
REMOVE: p
INSERT: p
```

# Update `{"label":"K","$global":{"theme":"d","serializedGlobals":["theme"]}}`

# Update `{"label":"K","$global":{"theme":"e","serializedGlobals":["theme"]}}`

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<p>
  42
</p>
```
## Change
```
REMOVE: p
INSERT: p
```
## Console
```
LOG "direct" "K" "e"
LOG "through function" "Ke"
```
