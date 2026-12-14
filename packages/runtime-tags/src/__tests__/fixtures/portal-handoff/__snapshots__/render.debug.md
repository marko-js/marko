# Render
```html
<button
  id="go"
>
  toggle
</button>
<div
  class="enabled"
  id="target"
  style="--mode:off"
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
  toggle
</button>
<div
  class="enabled"
  id="target"
  style="--mode:on"
/>
```
## Change
```
UPDATE: body[class] "" => "active"
UPDATE: body[class] "active" => "active"
UPDATE: body[data-mode] "second" => "first"
UPDATE: body[data-mode] null => "first"
UPDATE: body[style] "" => "--flag: 1;"
UPDATE: body[style] "--flag: 2;" => "--flag: 1;"
UPDATE: #target[class] "" => "enabled"
UPDATE: #target[class] "enabled" => "enabled"
UPDATE: #target[style] "" => "--mode: on;"
UPDATE: #target[style] "--mode: off;" => "--mode: on;"
```

# Update
```js
const { body } = document;
assert.equal(body.dataset.mode, open ? "first" : "second");
assert.equal(body.style.getPropertyValue("--flag"), open ? "1" : "2");
assert.ok(body.classList.contains("active"));
const target = document.getElementById("target");
assert.equal(target.className, "enabled");
assert.equal(target.style.getPropertyValue("--mode"), open ? "on" : "off");
```

# Update
```js
document.getElementById("go").click();
```
```html
<button
  id="go"
>
  toggle
</button>
<div
  class="enabled"
  id="target"
  style="--mode:off"
/>
```
## Change
```
UPDATE: body[class] "" => "active"
UPDATE: body[class] "active" => "active"
UPDATE: body[data-mode] "first" => "second"
UPDATE: body[data-mode] null => "second"
UPDATE: body[style] "" => "--flag: 2;"
UPDATE: body[style] "--flag: 1;" => "--flag: 2;"
UPDATE: #target[class] "" => "enabled"
UPDATE: #target[class] "enabled" => "enabled"
UPDATE: #target[style] "" => "--mode: off;"
UPDATE: #target[style] "--mode: on;" => "--mode: off;"
```

# Update
```js
const { body } = document;
assert.equal(body.dataset.mode, open ? "first" : "second");
assert.equal(body.style.getPropertyValue("--flag"), open ? "1" : "2");
assert.ok(body.classList.contains("active"));
const target = document.getElementById("target");
assert.equal(target.className, "enabled");
assert.equal(target.style.getPropertyValue("--mode"), open ? "on" : "off");
```
