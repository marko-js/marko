# Render
```html
<button
  id="toggle"
>
  toggle
</button>
<button
  id="update"
>
  update
</button>
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<button
  id="toggle"
>
  toggle
</button>
<button
  id="update"
>
  update
</button>
```
## Change
```
UPDATE: body[class] "one two" => ""
UPDATE: body[style] "--x: 1;" => ""
UPDATE: body[style] "color: red; --x: 1;" => ""
```

# Update
```js
assert.equal(body.style.color, "");
assert.equal(body.style.getPropertyValue("--x"), "");
assert.equal(body.classList.length, 0);
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<button
  id="toggle"
>
  toggle
</button>
<button
  id="update"
>
  update
</button>
```
## Change
```
UPDATE: body[class] "" => "one two"
UPDATE: body[style] "" => "color: red; --x: 1;"
UPDATE: body[style] "color: red;" => "color: red; --x: 1;"
```

# Update
```js
document.getElementById("update").click();
```
```html
<button
  id="toggle"
>
  toggle
</button>
<button
  id="update"
>
  update
</button>
```
## Change
```
UPDATE: body[style] "color: red; --x: 1;" => "color: blue; --x: 1;"
```

# Update
```js
assert.equal(body.style.color, "blue");
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<button
  id="toggle"
>
  toggle
</button>
<button
  id="update"
>
  update
</button>
```
## Change
```
UPDATE: body[class] "one two" => ""
UPDATE: body[style] "--x: 1;" => ""
UPDATE: body[style] "color: blue; --x: 1;" => ""
```

# Update
```js
assert.equal(body.style.color, "");
assert.equal(body.style.getPropertyValue("--x"), "");
assert.equal(body.classList.length, 0);
```
