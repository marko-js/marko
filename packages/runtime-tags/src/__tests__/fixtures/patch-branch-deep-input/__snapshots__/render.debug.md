# Render `{"opts":{"show":true}}`
```html
<button>
  t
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
  t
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
  t
</button>
<span>
  shown
</span>
```
## Change
```
INSERT: span
```

# Update `{"opts":{"show":false}}`
```html
<button>
  t
</button>
```
## Change
```
REMOVE: span
```

# Update `{"opts":{"show":true}}`
```html
<button>
  t
</button>
<span>
  shown
</span>
```
## Change
```
INSERT: span
```
