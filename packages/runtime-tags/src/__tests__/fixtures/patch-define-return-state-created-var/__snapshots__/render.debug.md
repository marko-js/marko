# Render `{"show":false}`
```html
<button>
  inc
</button>
```

# Update `{"show":true}`
```html
<span>
  1
</span>
<button>
  inc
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
  inc
</button>
```
## Change
```
UPDATE: span::text "1" => "2"
```

# Update `{"show":true}`

# Update `{"show":false}`
```html
<button>
  inc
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
  inc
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
  inc
</button>
```
## Change
```
UPDATE: span::text "2" => "3"
```
