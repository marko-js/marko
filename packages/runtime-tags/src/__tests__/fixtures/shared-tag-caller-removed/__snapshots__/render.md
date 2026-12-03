# Render
```html
<button
  class="inc"
>
  0
</button>
<button
  class="inc"
>
  0
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Console
```
LOG "mounted"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="inc"
>
  0
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: .inc
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="inc"
>
  1
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: .inc::text "0" => "1"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="inc"
>
  1
</button>
<button
  class="inc"
>
  1
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: button:nth-of-type(1)
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="inc"
>
  2
</button>
<button
  class="inc"
>
  2
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "1" => "2"
UPDATE: button:nth-of-type(2)::text "1" => "2"
```
