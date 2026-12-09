# Render `{"title":"a"}`
```html
<button
  title="a"
>
  x
</button>
```

# Update `{"title":"b"}`
```html
<button
  title="b"
>
  x
</button>
```
## Change
```
UPDATE: button[title] "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```
## Console
```
LOG "static"
```
