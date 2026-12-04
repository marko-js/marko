# Render
```html
<p>
  1 1
</p>
<button
  class="both"
>
  both
</button>
<button
  class="a"
>
  a
</button>
```

# Update
```js
document.querySelector(selector).click();
```
```html
<p>
  2 3
</p>
<button
  class="both"
>
  both
</button>
<button
  class="a"
>
  a
</button>
```
## Change
```
UPDATE: p::text@0 "1" => "2"
UPDATE: p::text@2 "1" => "3"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<p>
  4 4
</p>
<button
  class="both"
>
  both
</button>
<button
  class="a"
>
  a
</button>
```
## Change
```
UPDATE: p::text@0 "2" => "4"
UPDATE: p::text@2 "3" => "4"
```
