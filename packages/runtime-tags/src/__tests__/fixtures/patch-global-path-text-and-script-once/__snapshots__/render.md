# Render `{"label":"1","$global":{"user":{"name":"a"},"serializedGlobals":["user"]}}`
```html
<button>
  t
</button>
<em>
  a1
</em>
```
## Console
```
LOG "effect" "a" "1"
```

# Update `{"label":"2","$global":{"user":{"name":"b"},"serializedGlobals":["user"]}}`
```html
<button>
  t
</button>
<em>
  b2
</em>
```
## Change
```
UPDATE: em::text "a1" => "b2"
```
## Console
```
LOG "effect" "b" "2"
```

# Update `{"label":"2","$global":{"user":{"name":"c"},"serializedGlobals":["user"]}}`
```html
<button>
  t
</button>
<em>
  c2
</em>
```
## Change
```
UPDATE: em::text "b2" => "c2"
```
## Console
```
LOG "effect" "c" "2"
```

# Update `{"label":"3","$global":{"user":{"name":"c"},"serializedGlobals":["user"]}}`
```html
<button>
  t
</button>
<em>
  c3
</em>
```
## Change
```
UPDATE: em::text "c2" => "c3"
```
## Console
```
LOG "effect" "c" "3"
```

# Update assertEffectRuns
