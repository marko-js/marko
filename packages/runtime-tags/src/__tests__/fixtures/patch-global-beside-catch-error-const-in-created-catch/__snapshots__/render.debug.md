# Render `{"early":false,"$global":{"brand":"p","serializedGlobals":["brand"]}}`
```html
<p>
  ok
</p>
```

# Update `{"early":true,"$global":{"brand":"q","serializedGlobals":["brand"]}}`
```html
<em>
  qearly!
</em>
```
## Change
```
REMOVE: p
INSERT: em
```

# Update assertText

# Update `{"early":true,"$global":{"brand":"r","serializedGlobals":["brand"]}}`
```html
<em>
  rearly!
</em>
```
## Change
```
UPDATE: em::text "qearly!" => "rearly!"
```

# Update assertText
