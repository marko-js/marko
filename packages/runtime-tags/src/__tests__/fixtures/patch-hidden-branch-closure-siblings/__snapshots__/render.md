# Render `{"show":false,"other":true,"label":"first"}`
```html
<button
  class="b"
>
  b
</button>
```

# Update
```js
document.querySelector("button.b").click();
```
```html
<button
  class="b"
>
  b
</button>
<i>
  first
</i>
```
## Change
```
INSERT: i
UPDATE: i::text " " => "first"
```

# Update
```js
document.querySelector("button.b").click();
```
```html
<button
  class="b"
>
  b
</button>
```
## Change
```
REMOVE: i
```

# Update `{"show":false,"other":true,"label":"second"}`

# Update
```js
document.querySelector("button.b").click();
```
```html
<button
  class="b"
>
  b
</button>
<i>
  second
</i>
```
## Change
```
INSERT: i
UPDATE: i::text " " => "second"
```

# Update `{"show":true,"other":false,"label":"third"}`
```html
<button
  class="a"
>
  a
</button>
<span>
  third
</span>
```
## Change
```
REMOVE: button
REMOVE: i
INSERT: .a, span
UPDATE: span::text " " => "third"
```
