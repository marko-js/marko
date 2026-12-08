# Render `{"items":["a","b"],"show":true}`
```html
<button>
  a
</button>
<div />
<button>
  b
</button>
<div />
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  a
</button>
<div>
  A
</div>
<button>
  b
</button>
<div />
```
## Change
```
INSERT: div:nth-of-type(1)::text("A")
```
