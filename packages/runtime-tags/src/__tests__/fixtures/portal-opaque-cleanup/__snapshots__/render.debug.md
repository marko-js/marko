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
UPDATE: body[class] "extra" => ""
UPDATE: body[class] "one two extra" => ""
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
UPDATE: body[class] "" => "one two extra"
UPDATE: body[class] "one two" => "one two extra"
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
UPDATE: body[class] "one two extra" => "one two extra keep"
UPDATE: body[style] "color: red; --x: 1;" => "color: blue; --x: 1;"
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
UPDATE: body[class] "one two extra keep" => "one two keep updated"
UPDATE: body[class] "one two keep" => "one two keep updated"
```

# Update
```js
assert.equal(body.style.color, "blue");
assert.equal(body.classList.contains("extra"), false);
assert.ok(body.classList.contains("keep"));
assert.ok(body.classList.contains("updated"));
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
UPDATE: body[class] "keep updated" => ""
UPDATE: body[class] "one two keep updated" => ""
UPDATE: body[class] "updated" => ""
UPDATE: body[style] "--x: 1;" => ""
UPDATE: body[style] "color: blue; --x: 1;" => ""
```

# Update
```js
assert.equal(body.style.color, "");
assert.equal(body.style.getPropertyValue("--x"), "");
assert.equal(body.classList.length, 0);
```
