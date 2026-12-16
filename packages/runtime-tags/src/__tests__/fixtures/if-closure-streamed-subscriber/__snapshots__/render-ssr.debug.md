# Render `{"show":true,"promise":{"value":"value"}}`
```html
<button>
  increment
</button>
loading
```

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<button>
  increment
</button>
<span>
  value 2
</span>
```
## Change
```
REMOVE: ::text("loading")
INSERT: span
INSERT: span::text("value ")
INSERT: span::text("2")
UPDATE: span::text@6 "1" => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  increment
</button>
<span>
  value 3
</span>
```
## Change
```
UPDATE: span::text@6 "2" => "3"
```
