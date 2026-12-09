# Render `{"name":"a"}`
```html
<button>
  toggle
</button>
<div>
  <span>
    Hello a
  </span>
</div>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div>
  <span>
    Goodbye
  </span>
</div>
```
## Change
```
REMOVE: div > span::text("Hello ")
REMOVE: div > span::text("a")
INSERT: div > span::text("Goodbye")
```

# Update `{"name":"b"}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div>
  <span>
    Hello b
  </span>
</div>
```
## Change
```
REMOVE: div > span::text("Goodbye")
INSERT: div > span::text("Hello "), div > span::text("b")
UPDATE: div > span::text@6 "" => "b"
```
