# Render `{"other":1,"$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<i>
  1
</i>
```

# Update `{"other":2,"$global":{"theme":"light","serializedGlobals":["theme"]}}`
```html
<i>
  2
</i>
```
## Change
```
UPDATE: i::text "1" => "2"
```
## Console
```
LOG "light"
```

# Update
```js
document.body.click();
```

# Update checkRuns
