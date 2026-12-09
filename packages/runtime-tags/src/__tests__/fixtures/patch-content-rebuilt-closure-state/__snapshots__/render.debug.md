# Render `{"show":true}`
```html
<button>
  add
</button>
<span>
  shown
</span>
<span>
  shown
</span>
```

# Update `{"show":false}`
```html
<button>
  add
</button>
```
## Change
```
REMOVE: span
REMOVE: span
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"show":true}`
```html
<button>
  add
</button>
<span>
  shown
</span>
<span>
  shown
</span>
<span>
  shown
</span>
```
## Change
```
INSERT: span:nth-of-type(1)
INSERT: span:nth-of-type(2)
INSERT: span:nth-of-type(3)
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  add
</button>
<span>
  shown
</span>
<span>
  shown
</span>
<span>
  shown
</span>
<span>
  shown
</span>
```
## Change
```
INSERT: span:nth-of-type(4)
```
