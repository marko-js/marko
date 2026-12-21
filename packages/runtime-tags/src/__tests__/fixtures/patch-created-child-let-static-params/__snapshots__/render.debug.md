# Render `{"show":false}`

# Update `{"show":true}`
```html
<button>
  clear
</button>
<em>
  static
</em>
<button>
  clear
</button>
<em>
  static
</em>
```
## Change
```
INSERT: button:nth-of-type(1), em:nth-of-type(1), button:nth-of-type(2), em:nth-of-type(2)
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  clear
</button>
<button>
  clear
</button>
<em>
  static
</em>
```
## Change
```
REMOVE: em
```
