# Render `{"auto":false}`
```html
<a
  href="/next"
>
  idle
</a>
```
## Console
```
LOG "effect"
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
