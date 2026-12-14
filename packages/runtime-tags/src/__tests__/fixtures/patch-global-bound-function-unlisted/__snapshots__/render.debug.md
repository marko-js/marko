# Render `{"other":1,"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<b />
<button>
  edit
</button>
<i>
  1
</i>
```
## Console
```
LOG undefined
```

# Update `{"other":2,"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<b />
<button>
  edit
</button>
<i>
  2
</i>
```
## Change
```
UPDATE: i::text "1" => "2"
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"other":3,"$global":{"theme":"dark","serializedGlobals":["theme"]}}`
```html
<b />
<button>
  edit
</button>
<i>
  3
</i>
```
## Change
```
UPDATE: i::text "2" => "3"
```

# Update checkRuns
