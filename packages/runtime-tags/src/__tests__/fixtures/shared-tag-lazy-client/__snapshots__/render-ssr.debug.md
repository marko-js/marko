# Render
```html
<button
  id="open"
>
  open
</button>
<button>
  0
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
<button>
  0
</button>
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
<button>
  0
</button>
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
UPDATE: button:nth-of-type(2)::text "0" => "1"
```

# Update
```js
assert.equal(d.querySelectorAll("button")[2].textContent, "1");
```
