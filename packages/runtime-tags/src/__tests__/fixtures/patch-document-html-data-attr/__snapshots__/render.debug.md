# Render `{"theme":"light","page":"home"}`
```html
<button>
  0
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
```
## Change
```
UPDATE: .light[data-n] "0" => "1"
UPDATE: button::text "0" => "1"
```

# Update `{"theme":"dark","page":"about"}`
```html
<button>
  1
</button>
```
## Change
```
UPDATE: .dark[class] "light" => "dark"
UPDATE: .dark[data-page] "home" => "about"
```

# Update htmlAttrs

# Update `{"theme":"dark"}`
```html
<button>
  1
</button>
```
## Change
```
UPDATE: .dark[data-page] "about" => null
```

# Update htmlAttrs

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  2
</button>
```
## Change
```
UPDATE: .dark[data-n] "1" => "2"
UPDATE: button::text "1" => "2"
```

# Update `{"theme":"light","page":"home"}`
```html
<button>
  2
</button>
```
## Change
```
UPDATE: .light[class] "dark" => "light"
UPDATE: .light[data-page] null => "home"
```

# Update htmlAttrs
