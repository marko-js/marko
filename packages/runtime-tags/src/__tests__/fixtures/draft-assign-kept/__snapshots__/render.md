# Render
```html
<p>
  1
</p>
<button>
  assign
</button>
<button>
  source
</button>
```

# Update
```js
document
.querySelectorAll("button")
.values()
.find((button) => button.textContent === text) 
.click();
```
```html
<p>
  0
</p>
<button>
  assign
</button>
<button>
  source
</button>
```
## Change
```
UPDATE: p::text "1" => "0"
```

# Update
```js
document
.querySelectorAll("button")
.values()
.find((button) => button.textContent === text) 
.click();
```
```html
<p>
  9
</p>
<button>
  assign
</button>
<button>
  source
</button>
```
## Change
```
UPDATE: p::text "0" => "9"
```

# Update
```js
document
.querySelectorAll("button")
.values()
.find((button) => button.textContent === text) 
.click();
```

# Update assertKeepsAssigned
