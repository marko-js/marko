# Render
```html
<button>
  0
</button>
<button
  class="toggle"
>
  toggle
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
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
UPDATE: button:nth-of-type(1)::text "0" => "1"
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button>
  1
</button>
<button>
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
INSERT: button:nth-of-type(2)
```

# Update
```js
document.querySelectorAll("button")[1].click();
```
```html
<button>
  2
</button>
<button>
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

# Update
```js
document.querySelector(".toggle").click();
```
```html
<button>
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
REMOVE: button
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  3
</button>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "2" => "3"
```
