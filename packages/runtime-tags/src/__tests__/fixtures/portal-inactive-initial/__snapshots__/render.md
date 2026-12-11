# Render
```html
<button
  id="on"
>
  On
</button>
<button
  id="show"
>
  Show
</button>
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="on"
>
  On
</button>
<button
  id="show"
>
  Show
</button>
```
## Change
```
UPDATE: body[class] null => "x"
UPDATE: body[data-x] null => "yes"
UPDATE: body[style] null => "--y: 1;"
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="on"
>
  On
</button>
<button
  id="show"
>
  Show
</button>
```
## Change
```
UPDATE: body[class] "x" => ""
UPDATE: body[data-x] "yes" => null
UPDATE: body[style] "--y: 1;" => ""
```
