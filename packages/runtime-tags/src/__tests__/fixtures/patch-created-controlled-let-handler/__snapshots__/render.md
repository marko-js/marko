# Render `{"show":false}`

# Update `{"show":true}`
```html
<button>
  1
</button>
<output>
  1
</output>
```
## Change
```
INSERT: button, output
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  2
</button>
<output>
  2
</output>
```
## Change
```
UPDATE: button::text "1" => "2"
UPDATE: output::text "1" => "2"
```

# Update
```js
document.querySelector("button").click();
```
