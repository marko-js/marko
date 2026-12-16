# Render
```html
<button>
  toggle
</button>
<div
  class="open extra"
  id="list"
>
  <p>
    1
  </p>
  <p>
    2
  </p>
  <b>
    after
  </b>
</div>
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div
  class="closed extra"
  id="list"
>
  <b>
    after
  </b>
</div>
```
## Change
```
UPDATE: #list[class] "open extra" => "closed extra"
REMOVE: #list > p
REMOVE: #list > p
```

# Update
```js
const el = d.getElementById("list");
assert.equal(el.textContent, text);
assert.ok(el.classList.contains("extra"));
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<div
  class="open extra"
  id="list"
>
  <p>
    1
  </p>
  <p>
    2
  </p>
  <b>
    after
  </b>
</div>
```
## Change
```
UPDATE: #list[class] "closed extra" => "open extra"
INSERT: #list > p:nth-of-type(1)
INSERT: #list > p:nth-of-type(2)
```

# Update
```js
const el = d.getElementById("list");
assert.equal(el.textContent, text);
assert.ok(el.classList.contains("extra"));
```
