# Render
```html
<button
  id="go"
>
  go
</button>
<div
  class="taken"
  id="a"
>
  <span>
    modal
  </span>
</div>
<div
  id="b"
/>
```

# Update
```js
const a = document.getElementById("a");
assert.equal(a.textContent, "modal");
assert.ok(a.classList.contains("taken"));
a.click();
```
```html
<button
  id="go"
>
  go
</button>
<div
  class="taken"
  data-hit="yes"
  id="a"
>
  <span>
    modal
  </span>
</div>
<div
  id="b"
/>
```
## Change
```
UPDATE: #a[data-hit] null => "yes"
```

# Update
```js
assert.equal(document.getElementById("a").dataset.hit, "yes");
document.getElementById("go").click();
```
```html
<button
  id="go"
>
  go
</button>
<div
  class=""
  data-hit="yes"
  id="a"
/>
<div
  id="b"
/>
```
## Change
```
UPDATE: #a[class] "taken" => ""
REMOVE: #a > span
```

# Update
```js
const a = document.getElementById("a");
assert.equal(a.textContent, "");
assert.ok(!a.classList.contains("taken"));
```
