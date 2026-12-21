# Render `{"$global":{"data":{"count":1},"serializedGlobals":["data"]}}`
```html
<button>
  2
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  3
</button>
```
## Change
```
UPDATE: button::text "2" => "3"
```

# Update `{"$global":{"data":{"count":5},"serializedGlobals":["data"]}}`

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  4
</button>
```
## Change
```
UPDATE: button::text "3" => "4"
```
