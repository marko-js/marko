# Render `{"show":false,"label":"a"}`

# Update `{"show":true,"label":"b"}`
```html
<button
  class="a"
>
  0
</button>
<button
  class="s"
>
  0
</button>
```
## Change
```
INSERT: .a, .s
UPDATE: .a::text " " => "0"
```

# Update
```js
for (const button of d.querySelectorAll("button")) button.click();
```
```html
<button
  class="a"
>
  1
</button>
<button
  class="s"
>
  1
</button>
```
## Change
```
UPDATE: .a::text "0" => "1"
UPDATE: .s::text "0" => "1"
```
## Console
```
LOG "1{\"label\":\"b\"}" 0
```

# Update `{"show":true,"label":"c"}`
