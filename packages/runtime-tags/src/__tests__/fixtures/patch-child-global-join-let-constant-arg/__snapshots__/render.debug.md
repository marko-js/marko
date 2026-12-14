# Render `{"$global":{"n":1,"serializedGlobals":["n"]}}`
```html
<button>
  set
</button>
<span>
  3
</span>
```

# Update `{"$global":{"n":2,"serializedGlobals":["n"]}}`
```html
<button>
  set
</button>
<span>
  4
</span>
```
## Change
```
UPDATE: span::text "3" => "4"
```

# Update assertText

# Update `{"$global":{"n":3,"serializedGlobals":["n"]}}`
```html
<button>
  set
</button>
<span>
  5
</span>
```
## Change
```
UPDATE: span::text "4" => "5"
```

# Update assertText
