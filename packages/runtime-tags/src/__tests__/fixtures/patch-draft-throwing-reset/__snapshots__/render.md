# Render `{"title":"start"}`
```html
<form>
  <input
    value="start"
  />
</form>
<p>
  start
</p>
<button>
  change
</button>
```

# Update
```js
const input = document.querySelector("input");
input.value = "typed";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form>
  <input
    default-value="start"
    value="typed"
  />
</form>
<p>
  typed
</p>
<button>
  change
</button>
```
## Change
```
UPDATE: p::text "start" => "typed"
```

# Update
```js
await new Promise((resolve) => {
  document.defaultView.addEventListener("error", resolve, {
    once: true,
  });
  document.querySelector("form").reset();
});
```
## Error
```
reset
```

# Update `{"title":"next"}`
```html
<form>
  <input
    default-value="start"
    value="next"
  />
</form>
<p>
  next
</p>
<button>
  change
</button>
```
## Change
```
UPDATE: p::text "start" => "next"
```

# Update followsSource

# Update
```js
const input = document.querySelector("input");
input.value = "typed";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form>
  <input
    default-value="start"
    value="typed"
  />
</form>
<p>
  typed
</p>
<button>
  change
</button>
```
## Change
```
UPDATE: p::text "next" => "typed"
```

# Update
```js
document.querySelector("button").click();
```
```html
<form>
  <input
    default-value="start"
    value="temporary"
  />
</form>
<p>
  temporary
</p>
<button>
  change
</button>
```
## Change
```
UPDATE: p::text "typed" => "temporary"
```

# Update
```html
<form>
  <input
    default-value="start"
    value="typed"
  />
</form>
<p>
  typed
</p>
<button>
  change
</button>
```
## Change
```
UPDATE: p::text "temporary" => "typed"
```

# Update keepsEdit
