# Render
```html
<div
  class="foo bar"
  id="a"
  style="--a:func(a;b);--b:'a;b';color:red"
/>
```

# Update
```js
assert.equal(d.getElementById("a").classList.length, 2);
```
