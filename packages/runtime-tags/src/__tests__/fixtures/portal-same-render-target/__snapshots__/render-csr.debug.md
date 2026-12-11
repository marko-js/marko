# Render
```html
<div
  class="ready"
  id="cM_0"
>
  <span
    class="inner"
  >
    Teleported
  </span>
</div>
<button
  id="toggle"
>
  Toggle
</button>
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  class=""
  id="cM_0"
/>
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: #cM_0[class] "ready" => ""
REMOVE: #cM_0 > span
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  class="ready"
  id="cM_0"
>
  <span
    class="inner"
  >
    Teleported
  </span>
</div>
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: #cM_0[class] "" => "ready"
INSERT: .inner
```
