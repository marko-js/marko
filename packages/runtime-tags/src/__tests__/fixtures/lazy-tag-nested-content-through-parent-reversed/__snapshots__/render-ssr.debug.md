# Render
```html
<button>
  count:0
</button>
```
## Console
```
LOG "child"
LOG "grand-child"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  count:1
</button>
```
## Change
```
UPDATE: button::text@6 "0" => "1"
```
