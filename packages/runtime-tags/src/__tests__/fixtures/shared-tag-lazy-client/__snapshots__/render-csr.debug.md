# Render
```html
<button
  id="open"
>
  open
</button>
```

# Update
```js
d.getElementById("open").click();
```

# Update
```html
<button
  id="open"
>
  open
</button>
<section>
  <button>
    0
  </button>
</section>
```
## Change
```
INSERT: section
```

# Update
```js
d.querySelector("section button").click();
```
```html
<button
  id="open"
>
  open
</button>
<section>
  <button>
    1
  </button>
</section>
```
## Change
```
UPDATE: section > button::text "0" => "1"
```

# Update
```html
<button
  id="open"
>
  open
</button>
<section>
  <button>
    1
  </button>
</section>
<button>
  1
</button>
```
## Change
```
INSERT: button:nth-of-type(2)
```

# Update
```js
assert.equal(d.querySelectorAll("button")[2].textContent, "1");
```
