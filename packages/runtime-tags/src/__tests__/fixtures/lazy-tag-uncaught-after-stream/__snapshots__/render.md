# Render
```html
loading
```

# Update trackLoadFailure

# Update
```html
<button>
  ok 0
</button>
```
## Change
```
UPDATE: body[data-failed] null => "yes"
REMOVE: ::text("loading")
INSERT: button
INSERT: button::text("ok ")
INSERT: button::text("0")
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  ok 1
</button>
```
## Change
```
UPDATE: button::text@3 "0" => "1"
```

# Update assertStreamedEffect
