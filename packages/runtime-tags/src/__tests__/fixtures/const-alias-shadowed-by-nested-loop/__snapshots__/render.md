# Render `{"items":[{"name":"Fruit","kind":"food","children":[{"name":"Apple"},{"name":"Pear"}]}]}`
```html
<p>
  Fruit (food) / Apple
</p>
<p>
  Fruit (food) / Pear
</p>
```

# Update
```js
assert.deepEqual(Array.from(document.querySelectorAll("p"), getText), [
  "Fruit (food) / Apple",
  "Fruit (food) / Pear",
]);
```
