# Render
```html
<button
  class="a"
>
  a:
</button>
<button
  class="b"
>
  b:
</button>
<button
  class="a"
>
  a:
</button>
<button
  class="rename"
>
  rename
</button>
```

# Update
```js
document.querySelector(".a").click();
```
```html
<button
  class="a"
>
  a:!
</button>
<button
  class="b"
>
  b:
</button>
<button
  class="a"
>
  a:!
</button>
<button
  class="rename"
>
  rename
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "a:" => "a:!"
UPDATE: button:nth-of-type(3)::text "a:" => "a:!"
```

# Update
```js
document.querySelector(".b").click();
```
```html
<button
  class="a"
>
  a:!
</button>
<button
  class="b"
>
  b:!
</button>
<button
  class="a"
>
  a:!
</button>
<button
  class="rename"
>
  rename
</button>
```
## Change
```
UPDATE: .b::text "b:" => "b:!"
```

# Update
```js
document.querySelector(".rename").click();
```
```html
<button
  class="a"
>
  a:!
</button>
<button
  class="b"
>
  b:!
</button>
<button
  class="b"
>
  a:!
</button>
<button
  class="rename"
>
  rename
</button>
```
## Change
```
UPDATE: button:nth-of-type(3)[class] "a" => "b"
```

# Update
```js
document.querySelector(".a").click();
```
```html
<button
  class="a"
>
  a:!!
</button>
<button
  class="b"
>
  b:!
</button>
<button
  class="b"
>
  a:!!
</button>
<button
  class="rename"
>
  rename
</button>
```
## Change
```
UPDATE: .a::text "a:!" => "a:!!"
UPDATE: button:nth-of-type(3)::text "a:!" => "a:!!"
```
