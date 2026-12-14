# Render
```html
<button
  id="inc"
>
  +
</button>
<button
  id="toggle"
>
  Toggle
</button>
<div
  class="lazy-modal"
>
  Lazy 1
</div>
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="inc"
>
  +
</button>
<button
  id="toggle"
>
  Toggle
</button>
<div
  class="lazy-modal"
>
  Lazy 2
</div>
```
## Change
```
UPDATE: body[data-n] "1" => "2"
UPDATE: .lazy-modal::text@5 "1" => "2"
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="inc"
>
  +
</button>
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: body[class] "root lazy-open" => "root"
UPDATE: body[data-n] "2" => null
UPDATE: body[style] "--base: 1; --child: 1;" => "--base: 1;"
REMOVE: div
```

# Update
```js
assert.ok(body.classList.contains("root"));
assert.ok(!body.classList.contains("lazy-open"));
assert.equal(body.dataset.root, "yes");
assert.equal(body.dataset.n, undefined);
assert.equal(body.style.getPropertyValue("--base"), "1");
assert.equal(body.style.getPropertyValue("--child"), "");
```
