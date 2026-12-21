# Render `{"fail":false}`
```html
<button>
  open
</button>
<p>
  ok
</p>
```

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<button>
  open
</button>
<i>
  loading
</i>
```
## Change
```
REMOVE: p
INSERT: i
```

# Update `{"fail":true}`
```html
<button>
  open
</button>
<b>
  caught
</b>
```
## Change
```
REMOVE: i
INSERT: b
```

# Update Release
