# Render `{"show":false}`
```html
<button
  class="x"
>
  x
</button>
<button
  class="n"
>
  +
</button>
```

# Update `{"show":true}`
```html
<button
  class="x"
>
  x
</button>
<button
  class="n"
>
  +
</button>
<i>
  a:0
</i>
```
## Change
```
INSERT: i
UPDATE: i::text " " => "a:0"
```

# Update
```js
document.querySelector("button.n").click();
```
```html
<button
  class="x"
>
  x
</button>
<button
  class="n"
>
  +
</button>
<i>
  a:1
</i>
```
## Change
```
UPDATE: i::text "a:0" => "a:1"
```

# Update
```js
document.querySelector("button.x").click();
```
```html
<button
  class="x"
>
  x
</button>
<button
  class="n"
>
  +
</button>
<i>
  a!:1
</i>
```
## Change
```
UPDATE: i::text "a:1" => "a!:1"
```

# Update `{"show":true}`

# Update
```js
document.querySelector("button.x").click();
```
```html
<button
  class="x"
>
  x
</button>
<button
  class="n"
>
  +
</button>
<i>
  a!!:1
</i>
```
## Change
```
UPDATE: i::text "a!:1" => "a!!:1"
```
