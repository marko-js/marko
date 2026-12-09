# Render `{"id":"a"}`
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
    name="id"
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
UPDATE: form > input[value] null => "a"
```

# Update `{"id":"b"}`
```html
<form>
  <input
    name="id"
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

# Update
```html
<form>
  <input
    name="id"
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
