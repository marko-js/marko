# Render `{"name":"a"}`
```html
<button>
  toggle
</button>
<div>
  Hello a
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
  Goodbye
</div>
```
## Change
```
REMOVE: div::text("Hello ")
REMOVE: div::text("a")
INSERT: div::text("Goodbye")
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
  Hello b
</div>
```
## Change
```
REMOVE: div::text("Goodbye")
INSERT: div::text("Hello "), div::text("b")
UPDATE: div::text@6 "" => "b"
```
