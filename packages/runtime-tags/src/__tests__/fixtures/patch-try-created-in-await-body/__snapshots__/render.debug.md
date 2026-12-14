# Render `{"show":false,"promise":{}}`

# Update `{"show":true,"promise":{}}`
```html
<button>
  b 0
</button>
```
## Change
```
INSERT: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  b 1
</button>
```
## Change
```
UPDATE: button::text@2 "0" => "1"
```

# Update `{"show":true,"promise":{}}`
```html
<button>
  c 1
</button>
```
## Change
```
UPDATE: button::text@0 "b" => "c"
```
