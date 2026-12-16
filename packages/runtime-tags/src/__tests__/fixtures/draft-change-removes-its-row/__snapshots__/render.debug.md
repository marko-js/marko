# Render
```html
<button>
  a 
</button>
<button>
  b 
</button>
<button>
  c 
</button>
```

# Update
```js
document
  .querySelectorAll("button")
  .values()
  .find((button) => button.textContent.startsWith("b")) 
  .click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<button>
  a 
</button>
<button>
  c 
</button>
```
## Change
```
REMOVE: button
```

# Update
```js
(document.defaultView).settle();
await new Promise(setImmediate);
```
```html
<button>
  a 
</button>
<button>
  b 
</button>
<button>
  c 
</button>
```
## Change
```
INSERT: button:nth-of-type(2)
```
