# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<button>
  b
</button>
```
## Change
```
INSERT: button
```

# Update
```js
d.querySelector("button").click();
```
## Console
```
LOG "1function"
```

# Update `{"show":true,"label":"c"}`
```html
<button>
  c
</button>
```
## Change
```
UPDATE: button::text "b" => "c"
```
