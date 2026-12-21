# Render `{"value":1,"$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<button>
  0
</button>
<p>
  light
</p>
```
## Console
```
LOG 1
```

# Update `{"value":1,"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<button>
  0
</button>
<p>
  dark
</p>
```
## Change
```
UPDATE: p::text "light" => "dark"
```

# Update `{"value":2,"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
## Console
```
LOG 2
```
