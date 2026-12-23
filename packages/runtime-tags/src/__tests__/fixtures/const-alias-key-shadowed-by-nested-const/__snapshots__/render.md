# Render `{"users":[{"name":"Ada","id":"ada","friend":"Bob"}]}`
```html
<p
  friend="Bob"
  id="ada"
>
  Ada
</p>
<p>
  Bob knows Ada
</p>
```

# Update
```js
assert.deepEqual(Array.from(document.querySelectorAll("p"), getText), [
  "Ada",
  "Bob knows Ada",
]);
```
