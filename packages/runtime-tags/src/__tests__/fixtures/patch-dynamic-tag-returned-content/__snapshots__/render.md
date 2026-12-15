# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<i />
<button>
  b
</button>
<p>
  <button>
    b
  </button>
</p>
```
## Change
```
INSERT: i, button, p
```

# Update
```js
document.querySelector("p button").click();
```
## Console
```
LOG "b"
```

# Update `{"show":true,"label":"c"}`
```html
<i />
<button>
  c
</button>
<p>
  <button>
    c
  </button>
</p>
```
## Change
```
UPDATE: button::text "b" => "c"
UPDATE: p > button::text "b" => "c"
```

# Update
```js
document.querySelector("p button").click();
```
## Console
```
LOG "c"
```

# Update `{"show":false,"label":"d"}`
## Change
```
REMOVE: button
REMOVE: i
REMOVE: p
```

# Update `{"show":true,"label":"e"}`
```html
<i />
<button>
  e
</button>
<p>
  <button>
    e
  </button>
</p>
```
## Change
```
INSERT: i, button, p
```
