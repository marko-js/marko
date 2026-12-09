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
    hello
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
    hello
  </em>
</p>
```
## Change
```
REMOVE: div
INSERT: p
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
    hello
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
