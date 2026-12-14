# Render `{"$global":{"user":"bob","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<p>
  bob
</p>
```

# Update `{"$global":{"user":"ann","serializedGlobals":["user"]}}`
```html
<button>
  toggle
</button>
<p>
  ann
</p>
```
## Change
```
UPDATE: p::text "bob" => "ann"
```
