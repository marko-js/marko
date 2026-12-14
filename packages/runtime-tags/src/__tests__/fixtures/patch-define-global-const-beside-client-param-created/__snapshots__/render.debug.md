# Render `{"$global":{"data":{"filters":{"label":"a","show":false}},"serializedGlobals":["data"]}}`
```html
<button
  class="bump"
>
  bump
</button>
```

# Update `{"$global":{"data":{"filters":{"label":"b","show":true}},"serializedGlobals":["data"]}}`
```html
<span>
  b1
</span>
<button
  class="bump"
>
  bump
</button>
```
## Change
```
INSERT: span
UPDATE: span::text " " => "b1"
```

# Update
```js
document.querySelector("button.bump").click();
```
```html
<span>
  b1!
</span>
<button
  class="bump"
>
  bump
</button>
```
## Change
```
UPDATE: span::text "b1" => "b1!"
```

# Update `{"$global":{"data":{"filters":{"label":"c","show":true}},"serializedGlobals":["data"]}}`
```html
<span>
  c1!
</span>
<button
  class="bump"
>
  bump
</button>
```
## Change
```
UPDATE: span::text "b1!" => "c1!"
```
