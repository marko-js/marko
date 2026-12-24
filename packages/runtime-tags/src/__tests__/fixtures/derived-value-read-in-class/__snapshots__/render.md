# Render
```html
<button>
  Grow
</button>
<p>
  Small!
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
  Grow
</button>
<p>
  Large!
</p>
```
## Change
```
UPDATE: p::text "Small!" => "Large!"
```

# Update
```js
assert.equal(document.querySelector("p").textContent, expected);
```
