# Render `{"show":true}`
```html
<div />
<button>
  x
</button>
```

# Update
```js
d.querySelector("button").click();
```
```html
<div>
  pressed
</div>
<button>
  x
</button>
```
## Change
```
INSERT: div::text("pressed")
```

# Update assertPressed
