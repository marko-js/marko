# Render
```html
loading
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
INSERT: p::text("done")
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
