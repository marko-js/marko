# Render
```html
<output
  class="toasts"
/>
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

# Update
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
</output>
loading...
<button>
  a
</button>
```
## Change
```
INSERT: ::text("loading...")
```

# Update
```html
<output
  class="toasts"
>
  <p>
    a
  </p>
</output>
done
<button>
  a
</button>
```
## Change
```
REMOVE: ::text("loading...")
INSERT: ::text("done")
```
