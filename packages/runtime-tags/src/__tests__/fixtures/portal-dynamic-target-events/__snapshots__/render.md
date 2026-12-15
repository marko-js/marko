# Render
```html
<button
  id="a"
>
  A
</button>
<button
  id="b"
>
  B
</button>
<button
  id="swap"
>
  Swap
</button>
<button
  id="toggle"
>
  Toggle
</button>
<output>
  0
</output>
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="a"
>
  A
</button>
<button
  id="b"
>
  B
</button>
<button
  id="swap"
>
  Swap
</button>
<button
  id="toggle"
>
  Toggle
</button>
<output>
  1
</output>
```
## Change
```
UPDATE: output::text "0" => "1"
```

# Update
```js
document.getElementById(id).click();
```

# Update
```js
document.getElementById(id).click();
```

# Update
```js
document.getElementById(id).click();
```

# Update
```js
document.getElementById(id).click();
```
```html
<button
  id="a"
>
  A
</button>
<button
  id="b"
>
  B
</button>
<button
  id="swap"
>
  Swap
</button>
<button
  id="toggle"
>
  Toggle
</button>
<output>
  2
</output>
```
## Change
```
UPDATE: output::text "1" => "2"
```

# Update
```js
document.getElementById(id).click();
```

# Update
```js
document.getElementById(id).click();
```

# Update
```js
document.getElementById(id).click();
```

# Update
```js
document.head.click();
```

# Update
```js
assert.equal(document.querySelector("output").textContent, "2");
```

# Update
```js
document.getElementById(id).click();
```

# Update
```js
document.head.click();
```
```html
<button
  id="a"
>
  A
</button>
<button
  id="b"
>
  B
</button>
<button
  id="swap"
>
  Swap
</button>
<button
  id="toggle"
>
  Toggle
</button>
<output>
  3
</output>
```
## Change
```
UPDATE: output::text "2" => "3"
```

# Update
```js
assert.equal(document.querySelector("output").textContent, "3");
```
