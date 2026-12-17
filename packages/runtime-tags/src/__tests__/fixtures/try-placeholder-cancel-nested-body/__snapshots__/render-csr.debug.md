# Render

# Update
```html
<button>
  retry 1
</button>
```
## Change
```
INSERT: button
UPDATE: button::text@6 "" => "1"
```
## Console
```
LOG "placeholder mounted"
```

# Update
```js
document.querySelector("button").click();
```
```html
<b>
  nope
</b>
```
## Change
```
REMOVE: button
INSERT: b
UPDATE: button::text@6 "1" => "2"
```
## Console
```
LOG "placeholder destroyed"
```

# Update assertCatchPreserved
