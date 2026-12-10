# Render `{"show":false}`
```html
<button>
  1
</button>
```

# Update `{"show":true}`
## Console
```
LOG "value" 1
```

# Update
```js
document.querySelector("button").click();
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
LOG "value" 2
```

# Update `{"show":true}`

# Update `{"show":false}`

# Update `{"show":true}`
## Console
```
LOG "value" 2
```

# Update
```js
document.querySelector("button").click();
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
LOG "value" 3
```
