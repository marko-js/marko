# Render `{"show":false,"promise":{}}`
```html
<button>
  1
</button>
```

# Update `{"show":true,"promise":{}}`
```html
<span>
  q:1
</span>
<button>
  1
</button>
```
## Change
```
INSERT: span
UPDATE: span::text@2 "" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  q:2
</span>
<button>
  2
</button>
```
## Change
```
UPDATE: span::text@2 "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"show":true,"promise":{}}`
```html
<span>
  r:2
</span>
<button>
  2
</button>
```
## Change
```
UPDATE: span::text@0 "q" => "r"
```

# Update `{"show":false,"promise":{}}`
```html
<button>
  2
</button>
```
## Change
```
REMOVE: span
```

# Update `{"show":true,"promise":{}}`
```html
<span>
  t:2
</span>
<button>
  2
</button>
```
## Change
```
INSERT: span
UPDATE: span::text@2 "" => "2"
```

# Update
```js
document.querySelector("button").click();
```
```html
<span>
  t:3
</span>
<button>
  3
</button>
```
## Change
```
UPDATE: span::text@2 "2" => "3"
UPDATE: button::text "2" => "3"
```
