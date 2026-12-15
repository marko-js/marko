# Render `{"show":false}`

# Update `{"show":true}`
```html
<button>
  idle
</button>
```
## Change
```
INSERT: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  busy
</button>
```
## Change
```
UPDATE: button::text "idle" => "busy"
```
