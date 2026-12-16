# Render `{"show":true,"promise":{"value":"value"}}`
```html
<button>
  increment
</button>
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
loading
```
## Change
```
INSERT: ::text("loading")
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
