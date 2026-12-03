# Render
```html
<span>
  a
</span>
<button
  class="rename"
>
  rename
</button>
<button
  class="show"
>
  show
</button>
```
## Console
```
LOG "tracking a"
```

# Update
```js
document.querySelector(".rename").click();
```
```html
<span>
  b
</span>
<button
  class="rename"
>
  rename
</button>
<button
  class="show"
>
  show
</button>
```
## Change
```
UPDATE: span::text "a" => "b"
```

# Update
```js
document.querySelector(".show").click();
```
```html
<span>
  b
</span>
<span>
  b
</span>
<button
  class="rename"
>
  rename
</button>
<button
  class="show"
>
  show
</button>
```
## Change
```
INSERT: span:nth-of-type(2)
UPDATE: span:nth-of-type(2)::text " " => "b"
```
## Console
```
LOG "tracking b"
```
