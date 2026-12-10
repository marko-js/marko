# Render `{"q":"a"}`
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
<h1>
  a
</h1>
```

# Update
```js
type(document, "one");
```
```html
<form>
  <input
    default-value="a"
    value="one"
  />
  <button
    type="reset"
  />
</form>
<p>
  one
</p>
<h1>
  a
</h1>
```
## Change
```
UPDATE: p::text "a" => "one"
```

# Update `{"q":"b"}`
```html
<form>
  <input
    default-value="a"
    value="one"
  />
  <button
    type="reset"
  />
</form>
<p>
  one
</p>
<h1>
  b
</h1>
```
## Change
```
UPDATE: h1::text "a" => "b"
```

# Update
```js
type(document, "two");
```
```html
<form>
  <input
    default-value="a"
    value="two"
  />
  <button
    type="reset"
  />
</form>
<p>
  two
</p>
<h1>
  b
</h1>
```
## Change
```
UPDATE: p::text "one" => "two"
```

# Update
```js
document.querySelector("button").click();
```

# Update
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
<h1>
  b
</h1>
```
## Change
```
UPDATE: p::text "two" => "a"
```

# Update assertCreationValue
