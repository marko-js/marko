# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<button
  id="toggle"
>
  toggle
</button>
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
INSERT: #toggle
INSERT: i
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text " " => "b"
INSERT: p
INSERT: p > button
UPDATE: p > button::text " " => "b"
```

# Update
```js
document.querySelector("p button").click();
```
## Console
```
LOG "b"
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<button
  id="toggle"
>
  toggle
</button>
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
REMOVE: i
```

# Update `{"show":true,"label":"c"}`
```html
<button
  id="toggle"
>
  toggle
</button>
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
UPDATE: button:nth-of-type(2)::text "b" => "c"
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
REMOVE: #toggle
REMOVE: button
REMOVE: p
```

# Update `{"show":true,"label":"e"}`
```html
<button
  id="toggle"
>
  toggle
</button>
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
INSERT: #toggle
INSERT: i
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text " " => "e"
INSERT: p
INSERT: p > button
UPDATE: p > button::text " " => "e"
```
