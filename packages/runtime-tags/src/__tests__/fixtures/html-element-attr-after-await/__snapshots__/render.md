# Render

# Update
```html
<button>
  light
</button>
```
## Change
```
INSERT: button
INSERT: button::text("light")
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  dark
</button>
```
## Change
```
UPDATE: .dark[class] "light" => "dark"
UPDATE: button::text "light" => "dark"
```
