# Render
```html
loading
```

# Update
```html
<button>
  done 0
</button>
```
## Change
```
REMOVE: ::text("loading")
INSERT: button
INSERT: button::text("done ")
INSERT: button::text("0")
```

# Update captureCounters

# Update
```html
<button>
  done 0
</button>
<a>
  later
</a>
```
## Change
```
INSERT: a
INSERT: a::text("later")
```

# Update assertCountersReleased

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  done 1
</button>
<a>
  later
</a>
```
## Change
```
UPDATE: button::text@5 "0" => "1"
```
