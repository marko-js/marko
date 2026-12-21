# Render `{"show":false,"label":"SECRET_hidden"}`

# Update `{"show":true,"label":"first"}`
```html
<button>
  toggle
</button>
<span>
  first
</span>
```
## Change
```
INSERT: button, span
UPDATE: span::text " " => "first"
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

# Update `{"show":true,"label":"second"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<span>
  second
</span>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "second"
```

# Update `{"show":false,"label":"SECRET_later"}`
## Change
```
REMOVE: button
REMOVE: span
```

# Update `{"show":true,"label":"third"}`
```html
<button>
  toggle
</button>
<span>
  third
</span>
```
## Change
```
INSERT: button, span
UPDATE: span::text " " => "third"
```
