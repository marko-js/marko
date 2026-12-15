# Render
```html
<button
  id="go"
>
  go
</button>
<span>
  loading
</span>
<span>
  loading
</span>
```

# Update
```js
d.getElementById("go").click();
```
```html
<button
  id="go"
>
  go
</button>
```
## Change
```
UPDATE: body[class] "busy" => ""
REMOVE: span
REMOVE: span
```

# Update
```js
assert.equal(d.body.classList.contains("busy"), false);
```

# Update
```html
<button
  id="go"
>
  go
</button>
```
## Change
```
INSERT: #failure::text("failed")
INSERT: #late::text("late")
INSERT: t > em::text("nested")
INSERT: t > span::text("done")
INSERT: t > span::text("error")
```

# Update
```js
assert.equal(d.body.dataset.mode, undefined);
assert.equal(d.getElementById("late"), null);
assert.equal(d.body.dataset.error, undefined);
assert.equal(d.getElementById("failure"), null);
assert.equal(d.body.classList.contains("failed"), false);
assert.equal(d.querySelector("em"), null);
```
