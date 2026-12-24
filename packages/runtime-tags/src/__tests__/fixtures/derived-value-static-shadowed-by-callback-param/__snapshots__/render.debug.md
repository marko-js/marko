# Render
```html
<button>
  Grow
</button>
<p>
  [Small] Large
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
  Small [Large]
</p>
```
## Change
```
UPDATE: p::text "[Small] Large" => "Small [Large]"
```

# Update
```js
assert.equal(document.querySelector("p").textContent, expected);
```
