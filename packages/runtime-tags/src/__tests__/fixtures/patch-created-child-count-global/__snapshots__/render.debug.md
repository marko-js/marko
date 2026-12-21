# Render `{"show":false,"$global":{"prefix":"Count: ","serializedGlobals":["prefix"]}}`

# Update `{"show":true,"$global":{"prefix":"Count: ","serializedGlobals":["prefix"]}}`
```html
<button>
  +
</button>
<output>
  Count: 0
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
  +
</button>
<output>
  Count: 1
</output>
```
## Change
```
UPDATE: output::text "Count: 0" => "Count: 1"
```

# Update `{"show":true,"$global":{"prefix":"Total: ","serializedGlobals":["prefix"]}}`
```html
<button>
  +
</button>
<output>
  Total: 1
</output>
```
## Change
```
UPDATE: output::text "Count: 1" => "Total: 1"
```
