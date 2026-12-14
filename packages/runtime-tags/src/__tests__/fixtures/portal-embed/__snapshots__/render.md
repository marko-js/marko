# Render
```html
<div
  id="a"
/>
```

# Update
```js
d.body.click();
```
```html
<div
  id="a"
/>
```
## Change
```
UPDATE: body[data-hit] null => "yes"
```

# Update
```js
assert.equal(d.body.dataset.hit, "yes");
d.body.removeAttribute("data-hit");
d.getElementById("a").remove();
```
## Change
```
UPDATE: body[data-hit] "yes" => null
REMOVE: #a
```

# Update
```js
d.body.click();
```

# Update
```js
assert.equal(d.body.dataset.hit, undefined);
```
