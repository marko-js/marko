# Render `{"show":false,"start":0}`
```html
<button
  class="mode"
>
  mode
</button>
<p>
  A 0 B 0
</p>
<section />
```

# Update `{"show":true,"start":0}`
```html
<button
  class="mode"
>
  mode
</button>
<p>
  A 0 B 0
</p>
<section>
  <i>
    0
  </i>
  <b>
    zero
  </b>
  <button
    class="inc"
  >
    0
  </button>
</section>
```
## Change
```
UPDATE: body[data-count] null => "0"
INSERT: section > i, section > b, .inc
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
<section>
  <i>
    0
  </i>
  <b>
    zero
  </b>
  <button
    class="inc"
  >
    0
  </button>
</section>
```
## Change
```
UPDATE: p::text@6 "0" => "1"
```
