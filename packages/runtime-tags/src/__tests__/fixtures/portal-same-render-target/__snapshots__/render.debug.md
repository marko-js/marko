# Render
```html
<div
  class="ready"
  id="sM_1"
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
  id="sM_1"
/>
<button
  id="toggle"
>
  Toggle
</button>
```
## Change
```
UPDATE: #sM_1[class] "ready" => ""
REMOVE: #sM_1 > span
```

# Update
```js
document.getElementById("toggle").click();
```
```html
<div
  class="ready"
  id="sM_1"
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
UPDATE: #sM_1[class] "" => "ready"
INSERT: .inner
```
