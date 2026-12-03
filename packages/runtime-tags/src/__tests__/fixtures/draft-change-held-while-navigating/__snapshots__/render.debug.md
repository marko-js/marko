# Render
```html
<a
  href="/next"
>
  1 0
</a>
<button>
  source
</button>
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
  6 6
</a>
<button>
  source
</button>
```
## Change
```
UPDATE: a::text@0 "1" => "6"
UPDATE: a::text@2 "0" => "6"
```

# Update
```js
document.querySelector("button").click();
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
  href="/next"
>
  2 6
</a>
<button>
  source
</button>
```
## Change
```
UPDATE: a::text@0 "6" => "2"
```
