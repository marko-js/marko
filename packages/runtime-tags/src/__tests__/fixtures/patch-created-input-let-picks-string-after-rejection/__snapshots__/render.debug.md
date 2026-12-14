# Render `{"show":false,"start":true}`
```html
<u>
  true
</u>
```

# Update
```js
globalThis.__PICK_BRANCH_MOVED__ = true;
```

# Update `{"show":true,"start":true}`
## Console
```
ERROR Error: A patch changes a branch the page holds no marker for: the `<if>`'s condition differs from the page's render, but a patch takes it as unchanged, since it comes from outside `input` and `$global` (a server global, a module variable or a call, read here or passed in by a caller). Pass a value that differs between renders through `input` or `$global`.
```

## Patch rejected (navigate)

# Update
```js
globalThis.__PICK_BRANCH_MOVED__ = false;
```

# Update `{"show":true,"start":true}`
```html
<u>
  true
</u>
<b>
  two
</b>
<button>
  flip
</button>
```
## Change
```
INSERT: b, button
UPDATE: b::text " " => "two"
```

# Update assertPicked

# Update
```js
document.querySelector("button").click();
```
```html
<u>
  true
</u>
<b>
  one
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: b::text "two" => "one"
```

# Update assertPicked

# Update `{"show":true,"start":false}`
```html
<u />
<b>
  one
</b>
<button>
  flip
</button>
```
## Change
```
UPDATE: u::text "true" => ""
```
