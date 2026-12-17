# Render

# Update
## Change
```
INSERT: t > button::text("0")
```

# Update
```html
tail
```
## Change
```
INSERT: ::text("tail")
```

# Update
```html
<button>
  0
</button>
firstcaughttail
```
## Change
```
INSERT: button, ::text("first"), ::text("caught")
```
## Console
```
LOG "connected"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
firstcaughttail
```
## Change
```
UPDATE: button::text "0" => "1"
```
