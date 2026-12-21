# Render `{"show":false}`
```html
<button
  class="inc"
>
  inc
</button>
```

# Update `{"show":true}`
```html
<button
  class="own"
>
  1:10
</button>
<span>
  10
</span>
<button
  class="inc"
>
  inc
</button>
```
## Change
```
INSERT: .own, span
UPDATE: .own::text@0 "" => "1"
```

# Update
```js
document.querySelector(".own").click();
```
```html
<button
  class="own"
>
  1:11
</button>
<span>
  11
</span>
<button
  class="inc"
>
  inc
</button>
```
## Change
```
UPDATE: .own::text@2 "10" => "11"
UPDATE: span::text "10" => "11"
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="own"
>
  2:11
</button>
<span>
  11
</span>
<button
  class="inc"
>
  inc
</button>
```
## Change
```
UPDATE: .own::text@0 "1" => "2"
```

# Update `{"show":true}`

# Update `{"show":false}`
```html
<button
  class="inc"
>
  inc
</button>
```
## Change
```
REMOVE: button
REMOVE: span
```

# Update `{"show":true}`
```html
<button
  class="own"
>
  2:10
</button>
<span>
  10
</span>
<button
  class="inc"
>
  inc
</button>
```
## Change
```
INSERT: .own, span
UPDATE: .own::text@0 "" => "2"
```

# Update
```js
document.querySelector(".own").click();
```
```html
<button
  class="own"
>
  2:11
</button>
<span>
  11
</span>
<button
  class="inc"
>
  inc
</button>
```
## Change
```
UPDATE: .own::text@2 "10" => "11"
UPDATE: span::text "10" => "11"
```
