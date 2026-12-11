# Render
```html
<div
  id="sM_1"
>
  <span
    class="teleported"
  >
    Static
  </span>
</div>
<button
  id="toggle"
>
  toggle
</button>
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  class="open"
  id="sM_1"
>
  <span
    class="teleported"
  >
    Static
  </span>
</div>
<button
  id="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: #sM_1[class] null => "open"
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  class=""
  id="sM_1"
>
  <span
    class="teleported"
  >
    Static
  </span>
</div>
<button
  id="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: #sM_1[class] "open" => ""
```
