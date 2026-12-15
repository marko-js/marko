# Render
```html
<button>
  select
</button>
<div>
  no
</div>
<div
  class="visible"
/>
<div
  class="blurred"
/>
<div>
  no
</div>
<div
  class="visible"
/>
<div
  class="blurred"
/>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  select
</button>
<div
  class="active"
>
  yes
</div>
<div
  class=""
/>
<div
  class=""
/>
<div>
  no
</div>
<div
  class="visible"
/>
<div
  class="blurred"
/>
```
## Change
```
UPDATE: .active[class] null => "active"
UPDATE: .active::text "no" => "yes"
UPDATE: div:nth-of-type(2)[class] "visible" => ""
UPDATE: div:nth-of-type(3)[class] "blurred" => ""
```
