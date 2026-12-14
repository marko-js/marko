# Render `{"$global":{"label":"g1","serializedGlobals":["label"]}}`
```html
<p>
  ok
</p>
```

# Update `{"error":"x","$global":{"label":"g1","serializedGlobals":["label"]}}`
```html
<em>
  g1
</em>
```
## Change
```
REMOVE: p
INSERT: em
```
## Console
```
LOG "effect" "g1" "Error: x"
```

# Update assertEffectRuns

# Update `{"error":"x","$global":{"label":"g2","serializedGlobals":["label"]}}`
```html
<em>
  g2
</em>
```
## Change
```
UPDATE: em::text "g1" => "g2"
```
## Console
```
LOG "effect" "g2" "Error: x"
```

# Update assertEffectRuns
