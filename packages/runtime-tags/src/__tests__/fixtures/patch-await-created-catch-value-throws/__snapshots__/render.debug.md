# Render `{"show":false,"promise":{}}`
```html
<button>
  clear
</button>
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"show":true,"promise":{"value":"result"}}`
```html
<button>
  clear
</button>
caught missing result
```
## Change
```
INSERT: p
REMOVE: p
INSERT: ::text("caught "), ::text("missing result")
```
