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
