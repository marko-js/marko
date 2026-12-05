# Render
```html
<a
  href="/next"
>
  0
</a>
```

# Update
```js
document.querySelector("a").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<a
  href="/next"
>
  1
</a>
```
## Change
```
UPDATE: a::text "0" => "1"
```
## Console
```
LOG false
```

# Update
```js
document.querySelector("a").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
## Console
```
LOG true
```
