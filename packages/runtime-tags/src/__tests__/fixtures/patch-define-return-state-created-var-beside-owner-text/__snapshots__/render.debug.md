# Render `{"show":false}`
```html
<button>
  1
</button>
```

# Update `{"show":true}`
```html
<span>
  1
</span>
<button>
  1
</button>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  2
</span>
<button>
  2
</button>
```
## Change
```
UPDATE: span::text "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"show":true}`

# Update `{"show":false}`
```html
<button>
  2
</button>
```
## Change
```
REMOVE: span
```

# Update `{"show":true}`
```html
<span>
  2
</span>
<button>
  2
</button>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  3
</span>
<button>
  3
</button>
```
## Change
```
UPDATE: span::text "2" => "3"
UPDATE: button::text "2" => "3"
```
