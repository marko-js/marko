# Render `{"attrs":{"data-x":"x"},"$global":{"cspNonce":"doc","serializedGlobals":{"cspNonce":true}}}`
```html
<button>
  show
</button>
```

# Update watchDocument

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  show
</button>
```
## Change
```
INSERT: style
UPDATE: style[data-x] null => "x"
```

# Update connectedWithNonce
