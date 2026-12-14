# Render
```html
<button
  id="go"
>
  go
</button>
<div
  id="a"
>
  <div>
    inside
  </div>
  <span>
    extra
  </span>
</div>
<div
  id="list"
>
  <span>
    1
  </span>
  <span>
    2
  </span>
  <b>
    after
  </b>
</div>
```

# Update
```js
d.getElementById("go").click();
```
```html
<button
  id="go"
>
  go
</button>
<div
  id="a"
>
  <span>
    extra
  </span>
</div>
<div
  id="list"
>
  <b>
    after
  </b>
</div>
```
## Change
```
REMOVE: #a > div
REMOVE: #list > span
REMOVE: #list > span
```

# Update
```js
assert.equal(d.querySelector("#a span")?.textContent, "extra");
```

# Update
```js
assert.equal(d.getElementById("list").textContent, "after");
```

# Update
```js
d.getElementById("go").click();
```
```html
<button
  id="go"
>
  go
</button>
<div
  id="a"
>
  <div>
    inside
  </div>
  <span>
    extra
  </span>
</div>
<div
  id="list"
>
  <span>
    1
  </span>
  <span>
    2
  </span>
  <b>
    after
  </b>
</div>
```
## Change
```
INSERT: #a > div
INSERT: #list > span:nth-of-type(1)
INSERT: #list > span:nth-of-type(2)
```

# Update
```js
assert.equal(d.getElementById("a").textContent, "insideextra");
```

# Update
```js
assert.equal(d.getElementById("list").textContent, "12after");
```
