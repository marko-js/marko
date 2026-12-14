# Render
```html
<button>
  toggle
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
UPDATE: body[class] "dark extra" => "light extra"
UPDATE: body[style] "color: blue; --x: 1;" => "color:red;--x:1"
```

# Update
```js
assert.ok(body.classList.contains("extra"));
assert.equal(body.style.getPropertyValue("--x"), "1");
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
UPDATE: body[class] "light extra" => "dark extra"
UPDATE: body[style] "color:red;--x:1" => "color:blue;--x:1"
```

# Update
```js
assert.ok(body.classList.contains("extra"));
assert.equal(body.style.getPropertyValue("--x"), "1");
```
