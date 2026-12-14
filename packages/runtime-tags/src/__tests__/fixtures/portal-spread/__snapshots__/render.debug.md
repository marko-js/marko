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
  title="red"
/>
```
## Change
```
UPDATE: #a[class] "light extra" => "extra"
UPDATE: #a[style] "color: red; --x: 1 !important;" => "--x:1!important"
UPDATE: #a[title] "blue" => "red"
```

# Update
```js
const el = document.getElementById("a");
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
```
## Change
```
UPDATE: #a[class] "extra" => "light extra"
UPDATE: #a[style] "--x:1!important" => "color:red;--x:1!important"
UPDATE: #a[title] "red" => "blue"
```

# Update
```js
const el = document.getElementById("a");
assert.equal(el.dataset.mode, "extra");
assert.equal(el.className, className);
assert.equal(el.style.getPropertyValue("--x"), "1");
```
