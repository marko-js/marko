# Render `{"items":[{"name":"a","size":1},{"name":"b","size":2}]}`
```html
<button>
  Reverse
</button>
<p>
  Small
</p>
<p>
  Large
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
  Large
</p>
<p>
  Small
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
