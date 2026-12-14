# Render `{"show":false,"label":"Add","$global":{"suffix":"!","serializedGlobals":["suffix"]}}`
```html
<output>
  0
</output>
```

# Update `{"show":true,"label":"Add","$global":{"suffix":"!","serializedGlobals":["suffix"]}}`
```html
<output>
  0
</output>
<button>
  Add!
</button>
```
## Change
```
INSERT: button
UPDATE: button::text " " => "Add!"
```

# Update
```js
document.querySelector("button").click();
```
```html
<output>
  1
</output>
<button>
  Add!
</button>
```
## Change
```
UPDATE: output::text "0" => "1"
```

# Update `{"show":true,"label":"More","$global":{"suffix":"?","serializedGlobals":["suffix"]}}`
```html
<output>
  1
</output>
<button>
  More?
</button>
```
## Change
```
UPDATE: button::text "Add!" => "More?"
```
