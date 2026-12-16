# Render
```html
<button>
  show
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  show
</button>
<output>
  same
</output>
```
## Change
```
INSERT: output
UPDATE: output::text " " => "same"
```

# Update
```js
assert.equal(document.querySelector("output").textContent, "same");
```
