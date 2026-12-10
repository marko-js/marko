# Render `{"show":true,"label":"a"}`
```html
<button
  class="other"
>
  a:0
</button>
<section>
  <h2>
    a
  </h2>
  <button
    class="lazy"
  >
    0
  </button>
</section>
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="other"
>
  a:0
</button>
<section>
  <h2>
    a
  </h2>
  <button
    class="lazy"
  >
    1
  </button>
</section>
```
## Change
```
UPDATE: .lazy::text "0" => "1"
```

# Update `{"show":true,"label":"b"}`
```html
<button
  class="other"
>
  b:0
</button>
<section>
  <h2>
    b
  </h2>
  <button
    class="lazy"
  >
    1
  </button>
</section>
```
## Change
```
UPDATE: .other::text@0 "a" => "b"
UPDATE: section > h2::text "a" => "b"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="other"
>
  b:0
</button>
<section>
  <h2>
    b
  </h2>
  <button
    class="lazy"
  >
    2
  </button>
</section>
```
## Change
```
UPDATE: .lazy::text "1" => "2"
```
