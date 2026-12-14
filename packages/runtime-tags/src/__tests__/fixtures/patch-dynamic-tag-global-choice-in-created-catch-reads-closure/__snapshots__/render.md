# Render `{"early":false,"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<p>
  ok
</p>
```

# Update `{"early":true,"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<div
  class="wrap"
  data-label="early!"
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
```

# Update assertParent

# Update `{"early":true,"$global":{"p":true,"serializedGlobals":["p"]}}`
```html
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
```

# Update assertParent

# Update `{"early":true,"$global":{"p":false,"serializedGlobals":["p"]}}`
```html
<div
  class="wrap"
  data-label="early!"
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
UPDATE: .wrap[data-label] null => "early!"
INSERT: .wrap > em
```

# Update assertParent
