# Render `{"type":"hidden","v":"a"}`
```html
<button
  class="open"
>
  Edit
</button>
```

# Update
```js
document.querySelector(".open").click();
```
```html
<form>
  <input
    type="hidden"
    value="a"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
INSERT: form
UPDATE: form > input[type] null => "hidden"
UPDATE: form > input[value] null => "a"
```

# Update `{"type":"hidden","v":"b"}`
```html
<form>
  <input
    type="hidden"
    value="b"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: form > input[value] "a" => "b"
```

# Update assertMoved

# Update `{"type":"hidden"}`
```html
<form>
  <input
    type="hidden"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: form > input[value] "b" => null
```

# Update assertCleared

# Update `{"type":"text","v":"c"}`
```html
<form>
  <input
    default-value="c"
    type="text"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: form > input[type] "hidden" => "text"
UPDATE: form > input[value] null => "c"
```

# Update `{"type":"hidden","v":"d"}`
```html
<form>
  <input
    type="hidden"
    value="d"
  />
</form>
<button
  class="open"
>
  Edit
</button>
```
## Change
```
UPDATE: form > input[type] "text" => "hidden"
UPDATE: form > input[value] "c" => "d"
```

# Update assertCrossed
