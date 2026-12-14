# Render `{"$global":{"flag":true,"serializedGlobals":["flag"]}}`
```html
<div>
  <em>
    km
  </em>
</div>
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
REMOVE: div
```

# Update `{"$global":{"flag":true,"serializedGlobals":["flag"]}}`
```html
<div>
  <em>
    km
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div
UPDATE: div > em::text " " => "km"
```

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
REMOVE: div
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<div>
  <em>
    km
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div
UPDATE: div > em::text " " => "km"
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
REMOVE: div
```

# Update `{"$global":{"flag":true,"serializedGlobals":["flag"]}}`
```html
<div>
  <em>
    km
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: div
UPDATE: div > em::text " " => "km"
```
