# Render
```html
<div
  class="item-1 item-2"
  data-first="yes"
  id="list"
>
  <div
    class="row"
  >
    One
  </div>
  <div
    class="row"
  >
    Two
  </div>
</div>
<button
  id="add"
>
  Add
</button>
<button
  id="drop"
>
  Drop
</button>
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  class="item-1 item-2 item-3"
  data-first="yes"
  id="list"
>
  <div
    class="row"
  >
    One
  </div>
  <div
    class="row"
  >
    Two
  </div>
  <div
    class="row"
  >
    Three
  </div>
</div>
<button
  id="add"
>
  Add
</button>
<button
  id="drop"
>
  Drop
</button>
```
## Change
```
UPDATE: #list[class] "item-1 item-2" => "item-1 item-2 item-3"
INSERT: #list > div:nth-of-type(3)
UPDATE: #list > div:nth-of-type(3)::text " " => "Three"
```

# Update
```js
document.getElementById(id).click();
```
```html
<div
  class="item-2 item-3"
  id="list"
>
  <div
    class="row"
  >
    Two
  </div>
  <div
    class="row"
  >
    Three
  </div>
</div>
<button
  id="add"
>
  Add
</button>
<button
  id="drop"
>
  Drop
</button>
```
## Change
```
UPDATE: #list[class] "item-1 item-2 item-3" => "item-2 item-3"
UPDATE: #list[data-first] "yes" => null
REMOVE: #list > div
```
