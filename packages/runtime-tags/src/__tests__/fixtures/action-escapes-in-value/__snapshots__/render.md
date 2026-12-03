# Render
```html
<a
  href="/next"
>
  idle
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
  going
</a>
```
## Change
```
UPDATE: a::text "idle" => "going"
```
