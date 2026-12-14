# Render
```html
<div
  data-mode="first"
  id="a"
/>
<div
  data-mode="second"
  id="b"
/>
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
<div
  data-mode="second"
  id="a"
/>
<div
  data-mode="first"
  id="b"
/>
<button
  id="go"
>
  go
</button>
```
## Change
```
UPDATE: #a[data-mode] "first" => "second"
UPDATE: #a[data-mode] null => "second"
UPDATE: #b[data-mode] "second" => "first"
UPDATE: #b[data-mode] null => "first"
```

# Update
```js
assert.equal(d.getElementById("a").dataset.mode, "second");
assert.equal(d.getElementById("b").dataset.mode, "first");
```
