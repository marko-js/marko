# Render `{"name":"Northumberland","delayed":{"value":"Northumberland"}}`
```html
<button>
  Northumberland
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Northumberland?
</button>
```
## Change
```
UPDATE: button::text "Northumberland" => "Northumberland?"
```

# Update
```html
<button>
  Northumberland?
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
  Northumberland?
</button>
<button>
  Northumberland
</button>
```
## Change
```
REMOVE: ::text("loading")
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll("button")[1].click();
```
```html
<button>
  Northumberland?
</button>
<button>
  Northumberland!
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "Northumberland" => "Northumberland!"
```
