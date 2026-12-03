# Render
```html
<button>
  0
</button>
```

# Update
```html
<button>
  0
</button>
loading...
```
## Change
```
INSERT: ::text("loading...")
```

# Update
```html
<button>
  0
</button>
<button>
  0
</button>
```
## Change
```
REMOVE: ::text("loading...")
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
<button>
  1
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "0" => "1"
UPDATE: button:nth-of-type(2)::text "0" => "1"
```
