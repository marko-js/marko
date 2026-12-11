# Render
```html
<span>
  child
</span>
<button
  id="toggle"
>
  Toggle
</button>
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: body[class] "other on" => "other"
UPDATE: body[data-x] "hello" => null
UPDATE: body[style] "--z: 10px;" => ""
REMOVE: span
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<span>
  child
</span>
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: body[class] "other" => "other on"
UPDATE: body[data-x] null => "hello"
UPDATE: body[style] "" => "--z: 10px;"
INSERT: span
```
