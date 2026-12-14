# Render `{"show":false}`
```html
<button
  class="inc"
>
  1
</button>
```

# Update `{"show":true}`
```html
<span>
  1
</span>
<button
  class="set"
>
  set
</button>
<button
  class="inc"
>
  1
</button>
```
## Change
```
INSERT: span, .set
UPDATE: span::text " " => "1"
```

# Update
```js
document.querySelector(".set").click();
```
```html
<span>
  11
</span>
<button
  class="set"
>
  set
</button>
<button
  class="inc"
>
  11
</button>
```
## Change
```
UPDATE: span::text "1" => "11"
UPDATE: .inc::text "1" => "11"
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<span>
  12
</span>
<button
  class="set"
>
  set
</button>
<button
  class="inc"
>
  12
</button>
```
## Change
```
UPDATE: span::text "11" => "12"
UPDATE: .inc::text "11" => "12"
```

# Update `{"show":true}`

# Update `{"show":false}`
```html
<button
  class="inc"
>
  12
</button>
```
## Change
```
REMOVE: button
REMOVE: span
```

# Update `{"show":true}`
```html
<span>
  12
</span>
<button
  class="set"
>
  set
</button>
<button
  class="inc"
>
  12
</button>
```
## Change
```
INSERT: span, .set
UPDATE: span::text " " => "12"
```

# Update
```js
document.querySelector(".set").click();
```
```html
<span>
  22
</span>
<button
  class="set"
>
  set
</button>
<button
  class="inc"
>
  22
</button>
```
## Change
```
UPDATE: span::text "12" => "22"
UPDATE: .inc::text "12" => "22"
```
