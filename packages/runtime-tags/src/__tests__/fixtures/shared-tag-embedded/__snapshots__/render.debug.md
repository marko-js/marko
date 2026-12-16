# Render
```html
<aside>
  shared
</aside>
<div
  id="embed"
>
  <p>
    before
  </p>
</div>
```

# Update
```js
assert.equal(document.body.firstElementChild?.localName, "aside");
document.getElementById("embed").remove();
```
## Change
```
REMOVE: #embed
REMOVE: aside
```

# Update
```js
assert.equal(document.querySelector("aside"), null);
```
