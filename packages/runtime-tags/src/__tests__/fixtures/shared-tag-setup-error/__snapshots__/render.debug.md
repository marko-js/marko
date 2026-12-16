# Render `{"show":true}`
```html
<output
  class="toasts"
/>
caught
<button>
  a
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
</output>
caught
<button>
  a
</button>
```
## Change
```
INSERT: .toasts > p
```

# Update
```js
assert.equal(document.querySelector("output")?.textContent, "a");
```
