# Render `{"name":"Northumberland"}`
```html
<button>
  Northumberland
</button>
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
<button>
  Northumberland
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "Northumberland" => "Northumberland?"
```

# Update Release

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
