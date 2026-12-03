# Render `{"x":"a"}`
```html
<form>
  <input
    value="a"
  />
  <button
    type="reset"
  />
</form>
<p>
  a
</p>
```

# Update `{"x":"b"}`
```html
<form>
  <input
    default-value="a"
    value="b"
  />
  <button
    type="reset"
  />
</form>
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
```

# Update
```js
const input = document.querySelector("input");
input.value = "typed";
input.dispatchEvent(
  new document.defaultView.Event("input", { bubbles: true }),
);
```
```html
<form>
  <input
    default-value="a"
    value="typed"
  />
  <button
    type="reset"
  />
</form>
<p>
  typed
</p>
```
## Change
```
UPDATE: p::text "b" => "typed"
```

# Update `{"x":"c"}`

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<form>
  <input
    default-value="a"
    value="c"
  />
  <button
    type="reset"
  />
</form>
<p>
  c
</p>
```
## Change
```
UPDATE: p::text "a" => "c"
UPDATE: p::text "typed" => "c"
```

# Update `{"x":"d"}`
```html
<form>
  <input
    default-value="a"
    value="d"
  />
  <button
    type="reset"
  />
</form>
<p>
  d
</p>
```
## Change
```
UPDATE: p::text "c" => "d"
```

# Update assertFollowsSource
