# Render `{"items":[{"name":"Shirt","price":5},{"name":"Hat","price":3}]}`
```html
<button>
  Reverse
</button>
<p>
  S $5, M $5
</p>
<p>
  S $3, M $3
</p>
```

# Update
```js
assert.deepEqual(
  Array.from(document.querySelectorAll("p"), getText),
  expected,
);
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Reverse
</button>
<p>
  S $3, M $3
</p>
<p>
  S $5, M $5
</p>
```
## Change
```
REMOVE: p
INSERT: p:nth-of-type(1)
```

# Update
```js
assert.deepEqual(
  Array.from(document.querySelectorAll("p"), getText),
  expected,
);
```
