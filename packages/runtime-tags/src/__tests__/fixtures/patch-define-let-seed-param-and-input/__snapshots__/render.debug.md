# Render `{"show":false,"prefix":"a"}`
```html
<button>
  x
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  x!
</button>
```
## Change
```
UPDATE: button::text "x" => "x!"
```

# Update `{"show":true,"prefix":"c"}`
```html
<button>
  x!
</button>
<p>
  c x!
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "c x!"
```

# Update `{"show":false,"prefix":"c"}`
```html
<button>
  x!
</button>
```
## Change
```
REMOVE: p
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  x!!
</button>
```
## Change
```
UPDATE: button::text "x!" => "x!!"
```

# Update `{"show":true,"prefix":"e"}`
```html
<button>
  x!!
</button>
<p>
  e x!!
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "e x!!"
```
