# Render `{"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<button
  class="toggle"
>
  0
</button>
<div
  class="wrap"
>
  <em>
    x
  </em>
</div>
```

# Update `{"$global":{"p":true,"serializedGlobals":["p"]}}`
```html
<button
  class="toggle"
>
  0
</button>
<p>
  <em>
    x
  </em>
</p>
```
## Change
```
REMOVE: div
INSERT: p
INSERT: p > em
```

# Update assertParent

# Update `{"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<button
  class="toggle"
>
  0
</button>
<div
  class="wrap"
>
  <em>
    x
  </em>
</div>
```
## Change
```
REMOVE: p
INSERT: .wrap
INSERT: .wrap > em
```

# Update assertParent
