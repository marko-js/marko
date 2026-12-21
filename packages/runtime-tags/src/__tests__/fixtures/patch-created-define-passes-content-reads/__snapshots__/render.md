# Render `{"show":false,"x":"a","n":1}`

# Update `{"show":true,"x":"b","n":2}`
```html
<em>
  b 2
</em>
<button>
  0
</button>
```
## Change
```
INSERT: em, button
```

# Update
```js
document.querySelector("button").click();
```
```html
<em>
  b 2
</em>
<button>
  1
</button>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update `{"show":true,"x":"c","n":3}`
```html
<em>
  c 3
</em>
<button>
  1
</button>
```
## Change
```
UPDATE: em::text@0 "b" => "c"
UPDATE: em::text@2 "2" => "3"
```
