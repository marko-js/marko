# Render
```html
<div
  id="a"
>
  <span>
    one
  </span>
  <span>
    two
  </span>
  <span>
    three
  </span>
</div>
<button
  id="go"
>
  toggle
</button>
<em>
  one
</em>
<em>
  two
</em>
<em>
  three
</em>
```

# Update
```js
assert.equal(document.querySelectorAll("em")[1].textContent, "two");
assert.equal(document.getElementById("a").textContent, "onetwothree");
```

# Update
```js
document.getElementById("go").click();
```
```html
<div
  id="a"
/>
<button
  id="go"
>
  toggle
</button>
<em>
  one
</em>
<em>
  two
</em>
<em>
  three
</em>
```
## Change
```
REMOVE: #a > span
REMOVE: #a > span
REMOVE: #a > span
```

# Update
```js
document.getElementById("go").click();
```
```html
<div
  id="a"
>
  <span>
    one
  </span>
  <span>
    two
  </span>
  <span>
    three
  </span>
</div>
<button
  id="go"
>
  toggle
</button>
<em>
  one
</em>
<em>
  two
</em>
<em>
  three
</em>
```
## Change
```
INSERT: #a > span:nth-of-type(1)
INSERT: #a > span:nth-of-type(2)
INSERT: #a > span:nth-of-type(3)
```

# Update
```js
assert.equal(document.querySelectorAll("em")[1].textContent, "two");
assert.equal(document.getElementById("a").textContent, "onetwothree");
```
