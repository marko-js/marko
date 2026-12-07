# Render `{"show":true}`
```html
<div />
<button>
  press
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
  press
</button>
```
## Change
```
INSERT: div::text("pressed")
```

# Update assertPressed
