# Render `{"x":"a","show":false}`
```html
<button>
  +
</button>
```

# Update `{"x":"b","show":true}`
```html
<button>
  +
</button>
<i>
  b:0
</i>
```
## Change
```
INSERT: i
UPDATE: i::text " " => "b:0"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  +
</button>
<i>
  b:1
</i>
```
## Change
```
UPDATE: i::text "b:0" => "b:1"
```

# Update `{"x":"c","show":true}`
```html
<button>
  +
</button>
<i>
  c:1
</i>
```
## Change
```
UPDATE: i::text "b:1" => "c:1"
```
