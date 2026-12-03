# Render
```html
<output
  class="b"
>
  b: 0
</output>
<output
  class="a"
>
  a: 0
</output>
<button
  class="inc-a"
>
  a
</button>
<button
  class="inc-b"
>
  b
</button>
<button
  class="inc-a"
>
  a
</button>
```

# Update
```js
document.querySelector(".inc-a").click();
```
```html
<output
  class="b"
>
  b: 0
</output>
<output
  class="a"
>
  a: 1
</output>
<button
  class="inc-a"
>
  a
</button>
<button
  class="inc-b"
>
  b
</button>
<button
  class="inc-a"
>
  a
</button>
```
## Change
```
UPDATE: .a::text@3 "0" => "1"
```

# Update
```js
document.querySelector(".inc-b").click();
```
```html
<output
  class="b"
>
  b: 1
</output>
<output
  class="a"
>
  a: 1
</output>
<button
  class="inc-a"
>
  a
</button>
<button
  class="inc-b"
>
  b
</button>
<button
  class="inc-a"
>
  a
</button>
```
## Change
```
UPDATE: .b::text@3 "0" => "1"
```
