# Render
```html
<button>
  toggle
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<aside>
  shared
</aside>
<button>
  toggle
</button>
```
## Change
```
INSERT: aside
```

# Update
```js
document.querySelector("button").click();
```

# Update
```js
assert.ok(document.querySelector("aside"));
```

# Update Destroy
## Change
```
REMOVE: aside
REMOVE: button
```
## Console
```
LOG "released"
```

# Update
```js
assert.equal(document.querySelector("aside"), null);
```
