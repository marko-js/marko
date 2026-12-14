# Render `{"k":"k","$global":{"theme":"a","other":1,"serializedGlobals":["theme","other"]}}`
```html
<button>
  0
</button>
```
## Console
```
LOG "direct" "k" "a"
LOG "through function" "ka"
```

# Update `{"k":"k","$global":{"theme":"b","other":1,"serializedGlobals":["theme","other"]}}`
## Console
```
LOG "through function" "kb"
LOG "direct" "k" "b"
```

# Update `{"k":"k","$global":{"theme":"b","other":2,"serializedGlobals":["theme","other"]}}`

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  1
</button>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  2
</button>
```
## Change
```
UPDATE: button::text "1" => "2"
```
## Console
```
LOG "through function" "2b"
LOG "direct" 2 "b"
```

# Update `{"k":"k","$global":{"theme":"c","other":2,"serializedGlobals":["theme","other"]}}`
## Console
```
LOG "through function" "kc"
LOG "direct" "k" "c"
LOG "direct" 2 "c"
LOG "through function" "2c"
```

# Update `{"k":"k","$global":{"theme":"c","other":3,"serializedGlobals":["theme","other"]}}`

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  3
</button>
```
## Change
```
UPDATE: button::text "2" => "3"
```
## Console
```
LOG "through function" "3c"
LOG "direct" 3 "c"
```
