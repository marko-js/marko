# Render `{"items":["first","middle","last"]}`
```html
<button>
  first
</button>
<button>
  middle
</button>
<button>
  last
</button>
```

# Update
```js
document.querySelectorAll("button")[1].click();
```
```html
<button>
  first
</button>
<button>
  last
</button>
```
## Change
```
REMOVE: button
```
