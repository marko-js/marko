# Render `{"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<div
  class="wrap"
>
  <em>
    a
  </em>
</div>
<button
  class="toggle"
>
  toggle
</button>
```

# Update assertText

# Update `{"$global":{"p":true,"serializedGlobals":["p"]}}`
```html
<p>
  <em>
    a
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

# Update assertText

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<p>
  <em>
    b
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
REMOVE: p > em
INSERT: p > em
```

# Update assertText

# Update `{"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<div
  class="wrap"
>
  <em>
    b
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

# Update assertText

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<div
  class="wrap"
>
  <em>
    a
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
REMOVE: .wrap > em
INSERT: .wrap > em
```

# Update assertText

# Update `{"$global":{"p":true,"serializedGlobals":["p"]}}`
```html
<p>
  <em>
    a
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

# Update assertText
