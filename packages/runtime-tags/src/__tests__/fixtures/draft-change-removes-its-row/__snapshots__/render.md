# Render
```html
<a
  href="/remove/a"
>
  a 
</a>
<a
  href="/remove/b"
>
  b 
</a>
<a
  href="/remove/c"
>
  c 
</a>
```

# Update
```js
document.querySelector("a[href='/remove/b']").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<a
  href="/remove/a"
>
  a 
</a>
<a
  href="/remove/c"
>
  c 
</a>
```
## Change
```
REMOVE: a
```

# Update
```js
const window = document.defaultView;
window.dispatchEvent(
  new window.PageTransitionEvent("pageshow", { persisted: true }),
);
```
```html
<a
  href="/remove/a"
>
  a 
</a>
<a
  href="/remove/b"
>
  b 
</a>
<a
  href="/remove/c"
>
  c 
</a>
```
## Change
```
INSERT: a:nth-of-type(2)
```
