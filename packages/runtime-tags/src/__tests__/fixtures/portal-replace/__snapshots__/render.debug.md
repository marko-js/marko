# Render
```html
<button
  id="go"
>
  go
</button>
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
UPDATE: body[class] "" => "foo"
UPDATE: body[class] "foo" => "foo"
UPDATE: body[data-mode] "open" => "closed"
UPDATE: body[data-mode] null => "closed"
```

# Update
```js
assert.equal(d.body.dataset.mode, "closed");
assert.ok(d.body.classList.contains("foo"));
```
