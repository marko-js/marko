# Render
```html
<div
  data-page="1"
  id="slot"
/>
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

# Update
```html
<div
  data-child="1"
  data-page="1"
  id="slot"
/>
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
## Change
```
UPDATE: #document > html[data-lazy] null => "yes"
UPDATE: body[class] "root" => "root lazy-open"
UPDATE: body[data-n] null => "1"
UPDATE: body[style] "--base: 1;" => "--base: 1; --child: 1;"
UPDATE: #slot[data-child] null => "1"
INSERT: .lazy-modal
UPDATE: .lazy-modal::text@5 "" => "1"
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  data-child="2"
  data-page="2"
  id="slot"
/>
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
UPDATE: #slot[data-child] "1" => "2"
UPDATE: #slot[data-page] "1" => "2"
UPDATE: .lazy-modal::text@5 "1" => "2"
```

# Update
```js
const { dataset } = document.getElementById("slot");
assert.equal(dataset.page, "2");
assert.equal(dataset.child, "2");
assert.equal(document.documentElement.dataset.lazy, "yes");
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  data-page="2"
  id="slot"
/>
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
UPDATE: #document > html[data-lazy] "yes" => null
UPDATE: body[class] "root lazy-open" => "root"
UPDATE: body[data-n] "2" => null
UPDATE: body[style] "--base: 1; --child: 1;" => "--base: 1;"
REMOVE: div
UPDATE: #slot[data-child] "2" => null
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

# Update
```js
const { dataset } = document.getElementById("slot");
assert.equal(dataset.page, "2");
assert.equal(dataset.child, undefined);
assert.equal(document.documentElement.dataset.lazy, undefined);
```
