# Render
```html
<button
  id="on"
>
  On
</button>
<button
  id="show"
>
  Show
</button>
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="on"
>
  On
</button>
<button
  class="active"
  id="show"
  style="color:red"
>
  Show
</button>
```
## Change
```
UPDATE: body[class] null => "x"
UPDATE: body[data-x] null => "yes"
UPDATE: body[style] null => "--y: 1;"
UPDATE: #show[class] null => "active"
UPDATE: #show[style] null => "color: red;"
```

# Update
```js
const el = document.getElementById("show");
assert.equal(el.className, "active");
assert.equal(el.style.color, "red");
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="on"
>
  On
</button>
<button
  class=""
  id="show"
  style=""
>
  Show
</button>
```
## Change
```
UPDATE: body[class] "x" => ""
UPDATE: body[data-x] "yes" => null
UPDATE: body[style] "--y: 1;" => ""
UPDATE: #show[class] "active" => ""
UPDATE: #show[style] "color: red;" => ""
```

# Update
```js
const el = document.getElementById("show");
assert.equal(el.className, "");
assert.equal(el.style.color, "");
```
