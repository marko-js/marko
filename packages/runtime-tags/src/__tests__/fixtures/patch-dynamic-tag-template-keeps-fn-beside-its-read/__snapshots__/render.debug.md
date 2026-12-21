# Render `{"card":true,"name":"Ann"}`
```html
<button>
  toggle
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<b>
  Hi Ann
</b>
<i>
  Ann
</i>
```
## Change
```
INSERT: b, ::text(" "), i
UPDATE: b::text " " => "Hi Ann"
UPDATE: i::text " " => "Ann"
```

# Update `{"card":true,"name":"Bo"}`
```html
<button>
  toggle
</button>
<b>
  Hi Bo
</b>
<i>
  Bo
</i>
```
## Change
```
UPDATE: b::text "Hi Ann" => "Hi Bo"
UPDATE: i::text "Ann" => "Bo"
```
