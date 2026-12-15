# Render `{"target":"#a"}`
```html
<div
  class="foo bar"
  id="a"
  style="--a:func(a;b);--b:'a;b';color:red"
/>
```

# Update
```js
const a = d.getElementById("a");
assert.equal(a.classList.length, 2);
assert.equal(a.style.color, "red");
assert.equal(a.style.getPropertyValue("--a"), "func(a;b)");
assert.equal(a.style.getPropertyValue("--b"), "'a;b'");
assert.ok(!a.hasAttribute("data-off"));
```
