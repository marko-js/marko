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
INSERT: #late::text("late")
INSERT: t > span::text("done")
```

# Update
```js
assert.equal(d.body.dataset.mode, undefined);
assert.equal(d.getElementById("late"), null);
```
