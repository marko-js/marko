# Render

# Update
```html
<button>
  nope 0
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
  nope 1
</button>
```
## Change
```
UPDATE: button::text@5 "0" => "1"
```
