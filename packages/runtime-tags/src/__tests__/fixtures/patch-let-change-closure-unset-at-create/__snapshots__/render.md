# Render `{"show":false}`
```html
<button
  class="on"
>
  on
</button>
<p>
  A 0
</p>
```

# Update `{"show":true}`
```html
<button
  class="on"
>
  on
</button>
<p>
  A 0
</p>
<button
  class="inc"
>
  0
</button>
```
## Change
```
INSERT: .inc
```

# Update
```js
document.querySelector(".on").click();
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="on"
>
  on
</button>
<p>
  A 1
</p>
<button
  class="inc"
>
  0
</button>
```
## Change
```
UPDATE: p::text@2 "0" => "1"
```
