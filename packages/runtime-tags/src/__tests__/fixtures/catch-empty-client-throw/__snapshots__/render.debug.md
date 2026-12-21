# Render
```html
<button>
  fail
</button>
<span>
  first
</span>
<span>
  second
</span>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  fail
</button>
<span>
  second
</span>
```
## Change
```
REMOVE: span
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  fail
</button>
<b>
  boom
</b>
```
## Change
```
REMOVE: span
INSERT: b
```
