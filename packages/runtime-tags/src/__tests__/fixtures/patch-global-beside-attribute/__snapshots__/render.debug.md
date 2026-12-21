# Render `{"value":1,"$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<button>
  0
</button>
<button>
  light
</button>
```

# Update `{"value":1,"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<button>
  0
</button>
<button>
  dark
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "light" => "dark"
```

# Update `{"value":2,"$global":{"theme":"dark","serializedGlobals":["theme"]}}`

# Update
```js
document.querySelectorAll("button")[1].click();
```
## Console
```
LOG 2
```
