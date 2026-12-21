# Render `{"on":true,"color":"red"}`
```html
<span
  class="on"
>
  x
</span>
<p
  style="color:red"
>
  y
</p>
```

# Update `{"on":false}`
```html
<span
  class=""
>
  x
</span>
<p
  style=""
>
  y
</p>
```
## Change
```
UPDATE: span[class] "on" => ""
UPDATE: p[style] "color:red" => ""
```
