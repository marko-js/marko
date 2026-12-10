# Render `{"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<div
  class="wrap"
>
  <em>
    x
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"$global":{"p":true,"serializedGlobals":["p"]}}`
```html
<p>
  <em>
    x
  </em>
</p>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div
INSERT: p
INSERT: p > em
```

# Update assertWrapper

# Update `{"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<div
  class="wrap"
>
  <em>
    x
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
REMOVE: p
INSERT: .wrap
INSERT: .wrap > em
```

# Update assertWrapper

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
<div
  class="wrap"
>
  <em>
    x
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
INSERT: .wrap
INSERT: .wrap > em
```

# Update `{"$global":{"p":true,"serializedGlobals":["p"]}}`
```html
<p>
  <em>
    x
  </em>
</p>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: div
INSERT: p
INSERT: p > em
```

# Update assertWrapper

# Update `{"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<div
  class="wrap"
>
  <em>
    x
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
REMOVE: p
INSERT: .wrap
INSERT: .wrap > em
```

# Update assertWrapper
