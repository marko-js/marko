# Render `{"$global":{"show":false},"label":"SECRET_hidden"}`

# Update `{"$global":{"show":true},"label":"first"}`
```html
<button>
  toggle
</button>
<span>
  first!
</span>
```
## Change
```
INSERT: button, span
UPDATE: span::text@0 "" => "first"
UPDATE: span::text@5 "" => "!"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
```
## Change
```
REMOVE: span
```

# Update `{"$global":{"show":true},"label":"second"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<span>
  second!
</span>
```
## Change
```
INSERT: span
UPDATE: span::text@0 "" => "second"
UPDATE: span::text@6 "" => "!"
```
