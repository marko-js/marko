# Render
```html
<div
  id="a"
>
  <span>
    one
  </span>
  <span>
    two
  </span>
  <span>
    three
  </span>
</div>
```

# Update
```js
assert.equal(d.getElementById("a").textContent, "onetwothree");
```
