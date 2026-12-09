# Render `{"$global":{"flag":true,"serializedGlobals":["flag"]}}`
```html
<em>
  km
</em>
<em>
  km
</em>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"$global":{"flag":false,"serializedGlobals":["flag"]}}`
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
REMOVE: em
```

# Update assertText

# Update `{"$global":{"flag":true,"serializedGlobals":["flag"]}}`
```html
<em>
  km
</em>
<em>
  km
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em:nth-of-type(1), em:nth-of-type(2)
UPDATE: em:nth-of-type(1)::text " " => "km"
UPDATE: em:nth-of-type(2)::text " " => "km"
```

# Update assertText

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
REMOVE: em
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<em>
  km
</em>
<em>
  km
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em:nth-of-type(1), em:nth-of-type(2)
UPDATE: em:nth-of-type(1)::text " " => "km"
UPDATE: em:nth-of-type(2)::text " " => "km"
```

# Update `{"$global":{"flag":false,"serializedGlobals":["flag"]}}`
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: em
REMOVE: em
```

# Update assertText

# Update `{"$global":{"flag":true,"serializedGlobals":["flag"]}}`
```html
<em>
  km
</em>
<em>
  km
</em>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: em:nth-of-type(1), em:nth-of-type(2)
UPDATE: em:nth-of-type(1)::text " " => "km"
UPDATE: em:nth-of-type(2)::text " " => "km"
```

# Update assertText
