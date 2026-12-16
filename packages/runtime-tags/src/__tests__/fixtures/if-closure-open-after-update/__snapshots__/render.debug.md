# Render
```html
<button
  class="inc"
>
  increment
</button>
<button
  class="toggle"
>
  toggle
</button>
```

# Update
```js
document.querySelector(".inc").click();
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="inc"
>
  increment
</button>
<button
  class="toggle"
>
  toggle
</button>
<span>
  2
</span>
<button>
  3
</button>
```
## Change
```
INSERT: span, button:nth-of-type(3)
UPDATE: span::text " " => "2"
UPDATE: button:nth-of-type(3)::text " " => "3"
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="inc"
>
  increment
</button>
<button
  class="toggle"
>
  toggle
</button>
<span>
  3
</span>
<button>
  3
</button>
```
## Change
```
UPDATE: span::text "2" => "3"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="inc"
>
  increment
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: button
REMOVE: span
```

# Update
```js
document.querySelector(".inc").click();
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button
  class="inc"
>
  increment
</button>
<button
  class="toggle"
>
  toggle
</button>
<span>
  4
</span>
<button>
  3
</button>
```
## Change
```
INSERT: span, button:nth-of-type(3)
UPDATE: span::text " " => "4"
UPDATE: button:nth-of-type(3)::text " " => "3"
```
