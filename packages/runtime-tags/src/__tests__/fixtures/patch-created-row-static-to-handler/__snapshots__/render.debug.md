# Render `{"show":false}`
```html
<p>
  0
</p>
```

# Update `{"show":true}`
```html
<button
  class="r"
>
  x
</button>
<button
  class="r"
>
  x
</button>
<button
  class="r"
>
  x
</button>
<p>
  0
</p>
```
## Change
```
INSERT: button:nth-of-type(1), button:nth-of-type(2), button:nth-of-type(3)
```

# Update
```js
(d.querySelectorAll(sel)[i]).click();
```
```html
<button
  class="r"
>
  x
</button>
<button
  class="r"
>
  x
</button>
<button
  class="r"
>
  x
</button>
<p>
  3
</p>
```
## Change
```
UPDATE: p::text "0" => "3"
```
