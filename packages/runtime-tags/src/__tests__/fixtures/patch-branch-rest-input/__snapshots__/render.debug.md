# Render `{"label":"x","show":true}`
```html
<button>
  x
</button>
<span>
  shown
</span>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  x
</button>
```
## Change
```
REMOVE: span
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  x
</button>
<span>
  shown
</span>
```
## Change
```
INSERT: span
```

# Update `{"label":"x","show":false}`
```html
<button>
  x
</button>
```
## Change
```
REMOVE: span
```

# Update `{"label":"x","show":true}`
```html
<button>
  x
</button>
<span>
  shown
</span>
```
## Change
```
INSERT: span
```
