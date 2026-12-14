# Render `{"item":{}}`
```html
<div
  id="a"
>
  <span>
    Content: server
  </span>
</div>
<div
  id="b"
/>
<button>
  Move
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<div
  id="a"
/>
<div
  id="b"
>
  <span>
    Content: server
  </span>
</div>
<button>
  Move
</button>
```
## Change
```
REMOVE: #a > span
INSERT: #b > span
```

# Update
```js
document.querySelector("button").click();
```
```html
<div
  id="a"
>
  <span>
    Content: server
  </span>
</div>
<div
  id="b"
/>
<button>
  Move
</button>
```
## Change
```
INSERT: #a > span
REMOVE: #b > span
```
