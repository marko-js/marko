# Render
```html
<button>
  show
</button>
loading outerloading local
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  show
</button>
loading outer
<i>
  load failed
</i>
```
## Change
```
REMOVE: ::text("loading local")
INSERT: i
```

# Update
```html
<button>
  show
</button>
<em>
  load failed
</em>
<b>
  done
</b>
<i>
  load failed
</i>
```
## Change
```
REMOVE: ::text("loading outer")
INSERT: em, b
INSERT: b::text("done")
```
