# Render

# Update
```html
<button>
  0
</button>
<input
  value="ok"
/>
```
## Change
```
INSERT: button, input
```

# Update
```html
loading
```
## Change
```
REMOVE: button
REMOVE: input
INSERT: ::text("loading")
```

# Update
```html
<button>
  0
</button>
<input
  value="ok"
/>
<p>
  done
</p>
```
## Change
```
REMOVE: ::text("loading")
INSERT: button, input, p
```
## Console
```
LOG "connected"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
<input
  value="ok"
/>
<p>
  done
</p>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update assertInvalidInputReverted
