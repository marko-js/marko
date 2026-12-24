# Render
```html
<button>
  Rename
</button>
<p>
  a: 1 id
</p>
```

# Update
```js
assert.equal(document.querySelector("p").textContent, expected);
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Rename
</button>
<p>
  b: 1 id
</p>
```
## Change
```
UPDATE: p::text@0 "a" => "b"
```

# Update
```js
assert.equal(document.querySelector("p").textContent, expected);
```
