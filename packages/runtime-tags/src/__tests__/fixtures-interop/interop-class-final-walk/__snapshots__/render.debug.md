# Render
```html
<button>
  0
</button>
```

# Update
```html
<button>
  0
</button>
tail
```
## Change
```
INSERT: ::text("tail")
```

# Update assertStreamReleased

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
tail
```
## Change
```
UPDATE: button::text "0" => "1"
```
