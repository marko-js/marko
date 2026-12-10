# Render `{"active":false}`
```html
<button
  class="btn px-4 py-2"
>
  menu
</button>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button
  class="btn px-4 py-2 open"
>
  menu
</button>
```
## Change
```
UPDATE: .btn.px-4.py-2.open[class] "btn px-4 py-2" => "btn px-4 py-2 open"
```

# Update `{"active":true}`
```html
<button
  class="btn px-4 py-2 open active"
>
  menu
</button>
```
## Change
```
UPDATE: .btn.px-4.py-2.open.active[class] "btn px-4 py-2 open" => "btn px-4 py-2 open active"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button
  class="btn px-4 py-2 active"
>
  menu
</button>
```
## Change
```
UPDATE: .btn.px-4.py-2.active[class] "btn px-4 py-2 open active" => "btn px-4 py-2 active"
```

# Update `{"active":false}`
```html
<button
  class="btn px-4 py-2"
>
  menu
</button>
```
## Change
```
UPDATE: .btn.px-4.py-2[class] "btn px-4 py-2 active" => "btn px-4 py-2"
```
