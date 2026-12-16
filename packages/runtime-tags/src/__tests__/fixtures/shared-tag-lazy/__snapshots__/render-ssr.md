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
const buttons = document.querySelectorAll("button");
buttons[buttons.length - 1].click();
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
const buttons = document.querySelectorAll("button");
assert.equal(buttons[buttons.length - 1].textContent, "1");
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
const buttons = document.querySelectorAll("button");
assert.equal(buttons[buttons.length - 1].textContent, "1");
```
