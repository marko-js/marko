# Render `{"name":"Northumberland","delayed":{"value":"Northumberland"}}`
```html
<button>
  Northumberland
</button>
loading
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  Northumberland?
</button>
loading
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
<button>
  Northumberland
</button>
```
## Change
```
REMOVE: ::text("loading")
INSERT: button:nth-of-type(2)
INSERT: button:nth-of-type(2)::text("Northumberland")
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
