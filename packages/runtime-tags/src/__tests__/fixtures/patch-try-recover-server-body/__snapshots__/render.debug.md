# Render `{"value":""}`
```html
<button>
  0
</button>
<p>
  missing
</p>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  1
</button>
<p>
  missing
</p>
```
## Change
```
UPDATE: button::text "0" => "1"
```

# Update `{"value":"first"}`
```html
<button>
  1
</button>
<article
  data-origin="from-shell"
>
  <strong>
    from-server-first
  </strong>
</article>
```
## Change
```
REMOVE: p
INSERT: article
UPDATE: article > strong::text " " => "from-server-first"
```

# Update
```js
assert.equal(document.querySelector("button").textContent, "1");
assert.equal(document.querySelector("p, strong").textContent, expected);
```

# Update `{"value":""}`
```html
<button>
  1
</button>
<p>
  missing
</p>
```
## Change
```
REMOVE: article
INSERT: p
```

# Update
```js
assert.equal(document.querySelector("button").textContent, "1");
assert.equal(document.querySelector("p, strong").textContent, expected);
```

# Update `{"value":"second"}`
```html
<button>
  1
</button>
<article
  data-origin="from-shell"
>
  <strong>
    from-server-second
  </strong>
</article>
```
## Change
```
REMOVE: p
INSERT: article
UPDATE: article > strong::text " " => "from-server-second"
```

# Update
```js
assert.equal(document.querySelector("button").textContent, "1");
assert.equal(document.querySelector("p, strong").textContent, expected);
```
