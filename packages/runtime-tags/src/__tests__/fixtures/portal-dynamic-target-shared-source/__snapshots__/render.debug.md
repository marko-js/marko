# Render
```html
<div
  class="in-a"
  data-mode="a"
  data-t="#a"
  id="a"
>
  <span
    class="tpl-body"
  >
    a
  </span>
  <span
    class="ident-body"
  >
    #a
  </span>
</div>
<div
  id="b"
/>
<button
  id="swap"
>
  swap
</button>
```

# Update
```js
document.getElementById("swap").click();
```
```html
<div
  class=""
  id="a"
/>
<div
  class="in-b"
  data-mode="b"
  data-t="#b"
  id="b"
>
  <span
    class="tpl-body"
  >
    b
  </span>
  <span
    class="ident-body"
  >
    #b
  </span>
</div>
<button
  id="swap"
>
  swap
</button>
```
## Change
```
UPDATE: #a[class] "in-a" => ""
UPDATE: #a[data-mode] "a" => null
UPDATE: #a[data-t] "#a" => null
REMOVE: #a > .ident-body
REMOVE: #a > .tpl-body
UPDATE: #b[class] null => "in-b"
UPDATE: #b[data-mode] null => "b"
UPDATE: #b[data-t] null => "#b"
INSERT: .tpl-body
UPDATE: .tpl-body::text "a" => "b"
INSERT: .ident-body
UPDATE: .ident-body::text "#a" => "#b"
```

# Update
```js
document.getElementById("swap").click();
```
```html
<div
  class="in-a"
  data-mode="a"
  data-t="#a"
  id="a"
>
  <span
    class="tpl-body"
  >
    a
  </span>
  <span
    class="ident-body"
  >
    #a
  </span>
</div>
<div
  class=""
  id="b"
/>
<button
  id="swap"
>
  swap
</button>
```
## Change
```
UPDATE: #a[class] "" => "in-a"
UPDATE: #a[data-mode] null => "a"
UPDATE: #a[data-t] null => "#a"
INSERT: .tpl-body
UPDATE: .tpl-body::text "b" => "a"
INSERT: .ident-body
UPDATE: .ident-body::text "#b" => "#a"
UPDATE: #b[class] "in-b" => ""
UPDATE: #b[data-mode] "b" => null
UPDATE: #b[data-t] "#b" => null
REMOVE: #b > .ident-body
REMOVE: #b > .tpl-body
```
