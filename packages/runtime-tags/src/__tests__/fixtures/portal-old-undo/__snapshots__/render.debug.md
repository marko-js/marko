# Render
```html
<button
  id="go"
>
  go
</button>
<button
  id="two"
>
  take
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
<button
  id="two"
>
  take
</button>
```
## Change
```
UPDATE: body[class] "busy" => ""
UPDATE: body[data-mode] "loading" => null
```

# Update
```js
d.getElementById("two").click();
```
```html
<button
  id="go"
>
  go
</button>
<button
  id="two"
>
  take
</button>
```
## Change
```
UPDATE: body[class] "" => "busy"
UPDATE: body[data-mode] null => "other"
```

# Update
```js
assert.equal(d.body.dataset.mode, "other");
```

# Update
```html
<button
  id="go"
>
  go
</button>
<button
  id="two"
>
  take
</button>
<span>
  done
</span>
```
## Change
```
INSERT: span
INSERT: span::text("done")
```

# Update
```js
assert.equal(d.body.dataset.mode, "other");
```
