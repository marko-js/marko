# Render `{"show":false,"$global":{"prefix":"Page ","serializedGlobals":["prefix"]}}`

# Update `{"show":true,"$global":{"prefix":"Page ","serializedGlobals":["prefix"]}}`
```html
<button>
  next
</button>
<output>
  Page 2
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
  next
</button>
<output>
  Page 3
</output>
```
## Change
```
UPDATE: output::text "Page 2" => "Page 3"
```
