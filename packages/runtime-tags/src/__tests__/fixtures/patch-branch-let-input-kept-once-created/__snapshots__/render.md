# Render `{"show":false,"start":0}`

# Update `{"show":true,"start":5}`
```html
<button>
  5
</button>
```
## Change
```
INSERT: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  6
</button>
```
## Change
```
UPDATE: button::text "5" => "6"
```

# Update `{"show":true,"start":9}`
