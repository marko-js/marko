# Render `{"after":" world"}`
```html
<div>
  hello world
</div>
```

# Update
```js
document.querySelector("div").click();
```
## Console
```
LOG 1
```

# Update `{"after":" there"}`
```html
<div>
  hello there
</div>
```
## Change
```
UPDATE: div::text "hello world" => "hello there"
```

# Update
```js
document.querySelector("div").click();
```
## Console
```
LOG 2
```
