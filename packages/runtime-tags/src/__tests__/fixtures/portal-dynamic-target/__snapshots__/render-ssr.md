# Render
```html
<div
  class="active"
  data-slot="yes"
  id="a"
>
  <button
    class="inc"
  >
    0
  </button>
</div>
<div
  id="b"
/>
<button
  class="move"
>
  move
</button>
```

# Update
```js
document.querySelector(sel).click();
```
```html
<div
  class="active"
  data-slot="yes"
  id="a"
>
  <button
    class="inc"
  >
    1
  </button>
</div>
<div
  id="b"
/>
<button
  class="move"
>
  move
</button>
```
## Change
```
UPDATE: .inc::text "0" => "1"
```

# Update
```js
document.querySelector(sel).click();
```
```html
<div
  class=""
  id="a"
/>
<div
  class="active"
  data-slot="yes"
  id="b"
>
  <button
    class="inc"
  >
    1
  </button>
</div>
<button
  class="move"
>
  move
</button>
```
## Change
```
UPDATE: #a[class] "active" => ""
UPDATE: #a[data-slot] "yes" => null
REMOVE: #a > .inc
UPDATE: #b[class] null => "active"
UPDATE: #b[data-slot] null => "yes"
INSERT: .inc
```

# Update
```js
document.querySelector(sel).click();
```
```html
<div
  class=""
  id="a"
/>
<div
  class="active"
  data-slot="yes"
  id="b"
>
  <button
    class="inc"
  >
    2
  </button>
</div>
<button
  class="move"
>
  move
</button>
```
## Change
```
UPDATE: .inc::text "1" => "2"
```

# Update
```js
document.querySelector(sel).click();
```
```html
<div
  class="active"
  data-slot="yes"
  id="a"
>
  <button
    class="inc"
  >
    2
  </button>
</div>
<div
  class=""
  id="b"
/>
<button
  class="move"
>
  move
</button>
```
## Change
```
UPDATE: #a[class] "" => "active"
UPDATE: #a[data-slot] null => "yes"
INSERT: .inc
UPDATE: #b[class] "active" => ""
UPDATE: #b[data-slot] "yes" => null
REMOVE: #b > .inc
```
