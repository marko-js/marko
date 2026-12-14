# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<button>
  clear
</button>
<em>
  static b
</em>
```
## Change
```
INSERT: button, em
UPDATE: em::text@7 "" => "b"
```

# Update `{"show":true,"label":"c"}`
```html
<button>
  clear
</button>
<em>
  static c
</em>
```
## Change
```
UPDATE: em::text@7 "b" => "c"
```

# Update
```js
document.querySelector("button")?.click();
```
```html
<button>
  clear
</button>
```
## Change
```
REMOVE: em
```

# Update `{"show":true,"label":"d"}`
