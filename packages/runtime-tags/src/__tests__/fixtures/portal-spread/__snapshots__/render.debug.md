# Render
```html
<button
  id="go"
>
  go
</button>
<div
  class="light extra"
  data-mode="extra"
  id="a"
  style="--x:1 !important;color:red"
  title="blue"
/>
<input
  class="keep"
  data-other="yes"
  id="partial"
  title="hint"
  value="test"
/>
```

# Update
```js
document.getElementById("go").click();
```
```html
<button
  id="go"
>
  go
</button>
<div
  class="extra"
  data-mode="extra"
  id="a"
  style="--x:1!important"
/>
<input
  class="keep"
  data-other="yes"
  id="partial"
  value="test"
/>
```
## Change
```
UPDATE: #a[class] "light extra" => "extra"
UPDATE: #a[style] "color: red; --x: 1 !important;" => "--x:1!important"
UPDATE: #a[title] "blue" => null
UPDATE: #partial[title] "hint" => null
```

# Update
```js
const el = document.getElementById("a");
const partial = document.getElementById("partial");
assert.equal(partial.dataset.other, "yes");
assert.equal(partial.className, "keep");
assert.equal(el.dataset.mode, "extra");
assert.equal(el.className, className);
assert.equal(el.style.getPropertyValue("--x"), "1");
```

# Update
```js
document.getElementById("go").click();
```
```html
<button
  id="go"
>
  go
</button>
<div
  class="light extra"
  data-mode="extra"
  id="a"
  style="--x:1!important;color:red"
  title="blue"
/>
<input
  class="keep"
  data-other="yes"
  id="partial"
  title="hint"
  value="test"
/>
```
## Change
```
UPDATE: #a[class] "extra" => "light extra"
UPDATE: #a[style] "--x:1!important" => "color:red;--x:1!important"
UPDATE: #a[title] null => "blue"
UPDATE: #partial[title] null => "hint"
```

# Update
```js
const el = document.getElementById("a");
const partial = document.getElementById("partial");
assert.equal(partial.dataset.other, "yes");
assert.equal(partial.className, "keep");
assert.equal(el.dataset.mode, "extra");
assert.equal(el.className, className);
assert.equal(el.style.getPropertyValue("--x"), "1");
```
