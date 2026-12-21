# Render `{"$global":{"data":{"filters":{"on":false}}},"promise":{"value":1}}`
```html
loading
```

# Update `{"$global":{"data":{"filters":{"on":true}}},"promise":{"value":1}}`

# Update
```html
<div>
  <button>
    true
  </button>
</div>
```
## Change
```
REMOVE: ::text("loading")
INSERT: div
INSERT: div > button
INSERT: div > button::text("true")
UPDATE: div > button::text "" => "true"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  <button>
    true
  </button>
</div>
```
## Change
```
UPDATE: body[data-out] null => "{\"on\":false,\"v\":1}"
```
