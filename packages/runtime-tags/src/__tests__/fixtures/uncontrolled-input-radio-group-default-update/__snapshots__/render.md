# Render
```html
<form>
  <input
    name="untouched"
    type="radio"
    value="user"
  />
  <input
    name="picked"
    type="radio"
    value="user"
  />
  <input
    checked=""
    name="untouched"
    type="radio"
    value="admin"
  />
  <input
    checked=""
    name="picked"
    type="radio"
    value="admin"
  />
  <input
    name="untouched"
    type="radio"
    value="guest"
  />
  <input
    name="picked"
    type="radio"
    value="guest"
  />
</form>
<button
  id="move"
>
  Move
</button>
<button
  id="add"
>
  Add
</button>
```

# Update
```js
document.querySelector("[name=picked][value=guest]").click();
```

# Update
```js
document.getElementById("move").click();
```
```html
<form>
  <input
    default-checked=""
    name="untouched"
    type="radio"
    value="user"
  />
  <input
    default-checked=""
    name="picked"
    type="radio"
    value="user"
  />
  <input
    checked=""
    name="untouched"
    type="radio"
    value="admin"
  />
  <input
    name="picked"
    type="radio"
    value="admin"
  />
  <input
    name="untouched"
    type="radio"
    value="guest"
  />
  <input
    checked=""
    name="picked"
    type="radio"
    value="guest"
  />
</form>
<button
  id="move"
>
  Move
</button>
<button
  id="add"
>
  Add
</button>
```
## Change
```
UPDATE: form > input:nth-of-type(1)[checked] null => ""
UPDATE: form > input:nth-of-type(2)[checked] null => ""
UPDATE: form > input:nth-of-type(3)[checked] "" => null
UPDATE: form > input:nth-of-type(4)[checked] "" => null
```

# Update
```js
document.getElementById("add").click();
```
```html
<form>
  <input
    name="untouched"
    type="radio"
    value="user"
  />
  <input
    name="picked"
    type="radio"
    value="user"
  />
  <input
    name="untouched"
    type="radio"
    value="admin"
  />
  <input
    name="picked"
    type="radio"
    value="admin"
  />
  <input
    name="untouched"
    type="radio"
    value="guest"
  />
  <input
    name="picked"
    type="radio"
    value="guest"
  />
  <input
    checked=""
    name="untouched"
    type="radio"
    value="owner"
  />
  <input
    checked=""
    name="picked"
    type="radio"
    value="owner"
  />
</form>
<button
  id="move"
>
  Move
</button>
<button
  id="add"
>
  Add
</button>
```
## Change
```
UPDATE: form > input:nth-of-type(1)[checked] "" => null
UPDATE: form > input:nth-of-type(2)[checked] "" => null
INSERT: form > input:nth-of-type(7), form > input:nth-of-type(8)
UPDATE: form > input:nth-of-type(7)[checked] null => ""
UPDATE: form > input:nth-of-type(7)[value] null => "owner"
UPDATE: form > input:nth-of-type(8)[checked] null => ""
UPDATE: form > input:nth-of-type(8)[value] null => "owner"
```

# Update removeCreatedDefault
```html
<form>
  <input
    name="untouched"
    type="radio"
    value="user"
  />
  <input
    name="picked"
    type="radio"
    value="user"
  />
  <input
    name="untouched"
    type="radio"
    value="admin"
  />
  <input
    name="picked"
    type="radio"
    value="admin"
  />
  <input
    name="untouched"
    type="radio"
    value="guest"
  />
  <input
    name="picked"
    type="radio"
    value="guest"
  />
  <input
    checked=""
    name="untouched"
    type="radio"
    value="owner"
  />
  <input
    checked=""
    name="picked"
    type="radio"
    value="owner"
  />
</form>
<button
  id="move"
>
  Move
</button>
<button
  id="add"
>
  Add
</button>
```
## Change
```
UPDATE: form > input:nth-of-type(7)[checked] "" => null
```
