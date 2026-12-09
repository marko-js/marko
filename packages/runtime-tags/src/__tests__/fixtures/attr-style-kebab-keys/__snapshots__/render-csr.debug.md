# Render `{"color":"red","brand":"blue"}`
```html
<div
  style="-BrandColor:blue;backgroundColor:red;color:red"
/>
<div
  style="color:red"
/>
<div
  style="backgroundColor:red"
/>
<span
  style="backgroundColor:red"
/>
<div
  class="isActive"
/>
```

# Update `{"color":"green","brand":"blue"}`
```html
<div
  style="-BrandColor:blue;backgroundColor:green;color:green"
/>
<div
  style="color:green"
/>
<div
  style="backgroundColor:red"
/>
<span
  style="backgroundColor:green"
/>
<div
  class="isActive"
/>
```
## Change
```
UPDATE: div:nth-of-type(1)[style] "background-color: green; --brandColor: blue; color: red;" => "background-color: green; --brandColor: blue; color: green;"
UPDATE: div:nth-of-type(1)[style] "background-color: red; --brandColor: blue; color: red;" => "background-color: green; --brandColor: blue; color: green;"
UPDATE: div:nth-of-type(2)[style] "color:red" => "color:green"
UPDATE: span[style] "background-color: red;" => "background-color: green;"
```
