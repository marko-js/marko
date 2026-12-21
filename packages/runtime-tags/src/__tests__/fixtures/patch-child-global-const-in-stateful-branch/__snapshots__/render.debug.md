# Render `{"$global":{"data":{"filters":{"label":"a"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    a
  </button>
</span>
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"$global":{"data":{"filters":{"label":"b"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    b
  </button>
</span>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: span > button::text "a" => "b"
```

# Update `{"$global":{"data":{"filters":{"label":"c"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    c
  </button>
</span>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: span > button::text "b" => "c"
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: span
```

# Update
```js
document.querySelector("button.toggle").click();
```
```html
<span>
  <button>
    c
  </button>
</span>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: span
UPDATE: span > button::text " " => "c"
```

# Update `{"$global":{"data":{"filters":{"label":"d"}},"serializedGlobals":["data"]}}`
```html
<span>
  <button>
    d
  </button>
</span>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: span > button::text "c" => "d"
```
