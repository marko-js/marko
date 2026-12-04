# Render
```html
<button
  class="show"
>
  show
</button>
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="show"
>
  show
</button>
<button
  class="first"
>
  run
</button>
<span>
  v function
</span>
<button
  class="last"
>
  run
</button>
<span>
  v function
</span>
```
## Change
```
INSERT: .first, span:nth-of-type(1)
INSERT: .last, span:nth-of-type(2)
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="show"
>
  show
</button>
<button
  class="first"
>
  run
</button>
<span>
  first1 function
</span>
<button
  class="last"
>
  run
</button>
<span>
  v function
</span>
```
## Change
```
UPDATE: span:nth-of-type(1)::text@0 "v" => "first1"
```

# Update
```js
document.querySelector(selector).click();
```
```html
<button
  class="show"
>
  show
</button>
<button
  class="first"
>
  run
</button>
<span>
  first1 function
</span>
<button
  class="last"
>
  run
</button>
<span>
  last2 function
</span>
```
## Change
```
UPDATE: span:nth-of-type(2)::text@0 "v" => "last2"
```
