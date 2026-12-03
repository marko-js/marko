# Render
```html
<div
  class="row-1"
>
  <button>
    0
  </button>
</div>
<div
  class="row-2"
>
  <button>
    0
  </button>
</div>
<div
  class="row-3"
>
  <button>
    0
  </button>
</div>
<button
  class="remove"
>
  remove
</button>
<button
  class="add"
>
  add
</button>
```

# Update
```js
document.querySelector("div button").click();
```
```html
<div
  class="row-1"
>
  <button>
    1
  </button>
</div>
<div
  class="row-2"
>
  <button>
    1
  </button>
</div>
<div
  class="row-3"
>
  <button>
    1
  </button>
</div>
<button
  class="remove"
>
  remove
</button>
<button
  class="add"
>
  add
</button>
```
## Change
```
UPDATE: .row-1 > button::text "0" => "1"
UPDATE: .row-2 > button::text "0" => "1"
UPDATE: .row-3 > button::text "0" => "1"
```

# Update
```js
document.querySelector(".remove").click();
```
```html
<div
  class="row-2"
>
  <button>
    1
  </button>
</div>
<div
  class="row-3"
>
  <button>
    1
  </button>
</div>
<button
  class="remove"
>
  remove
</button>
<button
  class="add"
>
  add
</button>
```
## Change
```
REMOVE: .row-3
UPDATE: .row-2[class] "row-1" => "row-2"
UPDATE: .row-3[class] "row-2" => "row-3"
```

# Update
```js
document.querySelector("div button").click();
```
```html
<div
  class="row-2"
>
  <button>
    2
  </button>
</div>
<div
  class="row-3"
>
  <button>
    2
  </button>
</div>
<button
  class="remove"
>
  remove
</button>
<button
  class="add"
>
  add
</button>
```
## Change
```
UPDATE: .row-2 > button::text "1" => "2"
UPDATE: .row-3 > button::text "1" => "2"
```

# Update
```js
document.querySelector(".add").click();
```
```html
<div
  class="row-2"
>
  <button>
    2
  </button>
</div>
<div
  class="row-3"
>
  <button>
    2
  </button>
</div>
<div
  class="row-12"
>
  <button>
    2
  </button>
</div>
<button
  class="remove"
>
  remove
</button>
<button
  class="add"
>
  add
</button>
```
## Change
```
INSERT: .row-12
```

# Update
```js
document.querySelector("div button").click();
```
```html
<div
  class="row-2"
>
  <button>
    3
  </button>
</div>
<div
  class="row-3"
>
  <button>
    3
  </button>
</div>
<div
  class="row-12"
>
  <button>
    3
  </button>
</div>
<button
  class="remove"
>
  remove
</button>
<button
  class="add"
>
  add
</button>
```
## Change
```
UPDATE: .row-2 > button::text "2" => "3"
UPDATE: .row-3 > button::text "2" => "3"
UPDATE: .row-12 > button::text "2" => "3"
```
