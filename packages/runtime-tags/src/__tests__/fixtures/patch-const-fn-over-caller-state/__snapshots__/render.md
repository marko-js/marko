# Render `{"open":false}`
```html
<button>
  change
</button>
```

# Update `{"open":true}`
```html
<button>
  change
</button>
<span>
  one
</span>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "one"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  change
</button>
<span>
  one!
</span>
```
## Change
```
UPDATE: span::text "one" => "one!"
```

# Update `{"open":false}`
```html
<button>
  change
</button>
```
## Change
```
REMOVE: span
```

# Update `{"open":true}`
```html
<button>
  change
</button>
<span>
  one!
</span>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "one!"
```
