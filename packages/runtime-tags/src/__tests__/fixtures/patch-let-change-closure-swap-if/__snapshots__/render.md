# Render `{"show":false}`
```html
<button
  class="mode"
>
  mode
</button>
<p>
  A 0 B 0
</p>
```

# Update `{"show":true}`
```html
<button
  class="mode"
>
  mode
</button>
<p>
  A 0 B 0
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
document.querySelector(".mode").click();
```

# Update
```js
document.querySelector(".inc").click();
```
```html
<button
  class="mode"
>
  mode
</button>
<p>
  A 0 B 1
</p>
<button
  class="inc"
>
  0
</button>
```
## Change
```
UPDATE: p::text@6 "0" => "1"
```
