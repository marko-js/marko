# Render
```html
<button>
  0
</button>
<button>
  0
</button>
```

# Update
```js
document
.querySelector("body > button:last-of-type") 
.click();
```
```html
<button>
  0
</button>
<button>
  1
</button>
```
## Change
```
UPDATE: button:nth-of-type(2)::text "0" => "1"
```

# Update
```js
assert.equal(
  document.querySelector("body > button:last-of-type") 
    .textContent,
  "1",
);
```

# Update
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
```

# Update
```js
assert.equal(
  document.querySelector("body > button:last-of-type") 
    .textContent,
  "1",
);
```
