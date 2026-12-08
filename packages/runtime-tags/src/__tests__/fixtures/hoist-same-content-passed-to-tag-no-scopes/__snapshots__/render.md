# Render `{"label":"a"}`
```html
<button />
```

# Update
```js
document.querySelector("button").click();
```
```html
<button />
<div>
  a
</div>
```
## Change
```
INSERT: div
INSERT: div::text("a")
```
