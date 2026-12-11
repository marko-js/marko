# Render
```html
<div
  id="slot"
/>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  id="slot"
/>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
<div
  class="modal"
>
  <span
    class="val"
  >
    1
  </span>
  <button
    id="inc"
  >
    Inc
  </button>
</div>
```
## Change
```
UPDATE: body[class] "active" => "active"
UPDATE: body[data-count] null => "1"
UPDATE: body[style] "--root: 1;" => "--root: 1; --count: 1;"
INSERT: .modal
UPDATE: .val::text " " => "1"
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  id="slot"
/>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
<div
  class="modal"
>
  <span
    class="val"
  >
    2
  </span>
  <button
    id="inc"
  >
    Inc
  </button>
</div>
```
## Change
```
UPDATE: body[class] "active" => "active highlight"
UPDATE: body[data-count] "1" => "2"
UPDATE: body[style] "--root: 1; --count: 1;" => "--root: 2; --count: 2;"
UPDATE: body[style] "--root: 2; --count: 1;" => "--root: 2; --count: 2;"
UPDATE: .val::text "1" => "2"
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  id="slot"
/>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
<div
  class="modal"
>
  <span
    class="val"
  >
    2
  </span>
  <button
    id="inc"
  >
    Inc
  </button>
</div>
```
## Change
```
UPDATE: .app[class] "app is-active" => "app"
UPDATE: .app[data-mode] "on" => "off"
UPDATE: body[class] "active highlight" => "highlight"
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  class="highlight"
  data-count="2"
  id="slot"
  style="-Count:2"
>
  <div
    class="modal"
  >
    <span
      class="val"
    >
      2
    </span>
    <button
      id="inc"
    >
      Inc
    </button>
  </div>
</div>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
```
## Change
```
UPDATE: body[class] "highlight" => ""
UPDATE: body[data-count] "2" => null
UPDATE: body[style] "--root: 2; --count: 2;" => "--root: 2;"
REMOVE: .modal
UPDATE: #slot[class] null => "highlight"
UPDATE: #slot[data-count] null => "2"
UPDATE: #slot[style] null => "--count: 2;"
INSERT: .modal
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  class="highlight"
  data-count="3"
  id="slot"
  style="-Count:3"
>
  <div
    class="modal"
  >
    <span
      class="val"
    >
      3
    </span>
    <button
      id="inc"
    >
      Inc
    </button>
  </div>
</div>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
```
## Change
```
UPDATE: body[style] "--root: 2;" => "--root: 3;"
UPDATE: #slot[class] "highlight" => "highlight"
UPDATE: #slot[data-count] "2" => "3"
UPDATE: #slot[style] "--count: 2;" => "--count: 3;"
UPDATE: .val::text "2" => "3"
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  class=""
  id="slot"
  style=""
/>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
<div
  class="modal"
>
  <span
    class="val"
  >
    3
  </span>
  <button
    id="inc"
  >
    Inc
  </button>
</div>
```
## Change
```
UPDATE: body[class] "" => "highlight"
UPDATE: body[data-count] null => "3"
UPDATE: body[style] "--root: 3;" => "--root: 3; --count: 3;"
UPDATE: #slot[class] "highlight" => ""
UPDATE: #slot[data-count] "3" => null
UPDATE: #slot[style] "--count: 3;" => ""
REMOVE: #slot > .modal
INSERT: .modal
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  class=""
  id="slot"
  style=""
/>
<button
  id="toggle-active"
>
  Active
</button>
<button
  id="toggle-open"
>
  Open
</button>
<button
  id="swap-target"
>
  Swap
</button>
```
## Change
```
UPDATE: body[data-count] "3" => null
UPDATE: body[style] "--root: 3; --count: 3;" => "--root: 3;"
REMOVE: div
```
