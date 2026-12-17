# Render
```html
<button
  id="tags"
>
  0
</button>
<button
  data-parent="0"
  id="class"
>
  0
</button>
```

# Update
```js
document.querySelector("#tags").click();
document.querySelector("#class").click();
```
```html
<button
  id="tags"
>
  1
</button>
<button
  data-parent="1"
  id="class"
>
  1
</button>
```
## Change
```
UPDATE: #tags::text "0" => "1"
UPDATE: #class[data-parent] "0" => "1"
UPDATE: #class::text "0" => "1"
```
