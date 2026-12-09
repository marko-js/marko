# Render `{"title":"a","color":"red"}`
```html
<!--a-->
<button>
  +
</button>
```

# Update `{"title":"b","color":"blue"}`
```html
<!--b-->
<button>
  +
</button>
```
## Change
```
UPDATE: style::text ".a { color: red }" => ".a { color: blue }"
UPDATE: title::text "a | site" => "b | site"
UPDATE: #comment "a" => "b"
```

# Update
```js
document.querySelector("button").click();
```

# Update `{"title":"c","color":"green"}`
```html
<!--c-->
<button>
  +
</button>
```
## Change
```
UPDATE: style::text ".a { color: blue }" => ".a { color: green }"
UPDATE: title::text "b | site" => "c | site"
UPDATE: #comment "b" => "c"
```
