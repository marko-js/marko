# Render `{"show":true,"title":"a"}`
```html
<p>
  Last 0
</p>
<button
  class="swap"
>
  swap
</button>
<button
  class="inc"
>
  0
</button>
<span>
  a
</span>
```

# Update
```js
document.querySelector(".swap").click();
```

# Update `{"show":true,"title":"b"}`
```html
<p>
  Last 0
</p>
<button
  class="swap"
>
  swap
</button>
<button
  class="inc"
>
  0
</button>
<span>
  b
</span>
```
## Change
```
UPDATE: span::text "a" => "b"
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<p>
  Last -1
</p>
<button
  class="swap"
>
  swap
</button>
<button
  class="inc"
>
  0
</button>
<span>
  b
</span>
```
## Change
```
UPDATE: p::text@5 "0" => "-1"
```
