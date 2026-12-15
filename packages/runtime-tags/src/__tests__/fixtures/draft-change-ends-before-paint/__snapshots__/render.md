# Render
```html
<button>
  1
</button>
```

# Update
```js
document.querySelector("button").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<button>
  1
</button>
```
## Change
```
UPDATE: button::text "1" => "1"
UPDATE: button::text "5" => "1"
```
