# Render `{"show":false}`
```html
<button>
  set
</button>
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"show":true}`
```html
<button>
  set
</button>
<span>
  6
</span>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "6"
```
