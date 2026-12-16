# Render

# Update
```html
<button>
  0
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
  1
</button>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update
```js
assert.equal(document.querySelector("button").textContent, "1");
```
