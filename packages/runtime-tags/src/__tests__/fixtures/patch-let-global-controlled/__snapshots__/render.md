# Render `{"$global":{"data":{"count":1},"serializedGlobals":["data"]}}`
```html
<button>
  1
</button>
```

# Update `{"$global":{"data":{"count":2},"serializedGlobals":["data"]}}`
```html
<button>
  2
</button>
```
## Change
```
UPDATE: button::text "1" => "2"
```

# Update `{"$global":{"data":{"count":3},"serializedGlobals":["data"]}}`
```html
<button>
  3
</button>
```
## Change
```
UPDATE: button::text "2" => "3"
```
