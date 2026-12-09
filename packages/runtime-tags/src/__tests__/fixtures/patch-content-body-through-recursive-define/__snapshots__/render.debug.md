# Render `{"depth":2}`
```html
<div>
  x0!
</div>
<button>
  inc
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  x1!
</div>
<button>
  inc
</button>
```
## Change
```
UPDATE: div::text@1 "0" => "1"
```

# Update `{"depth":1}`
```html
<div>
  x1!
</div>
<button>
  inc
</button>
```
## Change
```
REMOVE: div::text("!")
REMOVE: div::text("1")
INSERT: div::text("1"), div::text("!")
UPDATE: div::text@1 "" => "1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<div>
  x2!
</div>
<button>
  inc
</button>
```
## Change
```
UPDATE: div::text@1 "1" => "2"
```

# Update `{"depth":3}`
```html
<div>
  x2!
</div>
<button>
  inc
</button>
```
## Change
```
REMOVE: div::text("!")
REMOVE: div::text("2")
INSERT: div::text("2"), div::text("!")
UPDATE: div::text@1 "" => "2"
```
