# Render

# Update
```html
loading...
```
## Change
```
INSERT: ::text("loading...")
```

# Update
```html
<output
  class="toasts"
/>
loading...
<button>
  a
</button>
```
## Change
```
INSERT: .toasts
INSERT: button
```

# Update
```html
<output
  class="toasts"
/>
loading...
<button>
  a
</button>
late
```
## Change
```
INSERT: ::text("late")
```

# Update
```html
<output
  class="toasts"
/>
done
<button>
  a
</button>
late
```
## Change
```
REMOVE: ::text("loading...")
INSERT: ::text("done")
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
done
<button>
  a
</button>
late
```
## Change
```
INSERT: .toasts > p
```

# Update
```js
assert.equal(document.querySelector("output")?.textContent, "a");
```
