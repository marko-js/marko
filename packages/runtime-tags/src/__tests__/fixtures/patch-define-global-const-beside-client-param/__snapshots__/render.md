# Render `{"$global":{"data":{"filters":{"fail":true,"label":"a"}},"serializedGlobals":["data"]}}`
```html
<span>
  a1
</span>
<button
  class="bump"
>
  bump
</button>
```

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"b"}},"serializedGlobals":["data"]}}`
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
UPDATE: span::text "a1" => "b1"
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

# Update `{"$global":{"data":{"filters":{"fail":true,"label":"c"}},"serializedGlobals":["data"]}}`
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
