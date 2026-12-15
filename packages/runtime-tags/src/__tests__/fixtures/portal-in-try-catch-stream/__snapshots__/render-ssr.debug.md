# Render
```html
<main />
```

# Update
```html
<main>
  <p>
    Caught: boom
  </p>
  <span>
    wait
  </span>
</main>
<div
  class="caught-banner"
>
  boom
</div>
<em>
  early
</em>
```
## Change
```
UPDATE: body[class] "" => "caught"
UPDATE: body[class] "tentative" => "caught"
UPDATE: body[data-outer] null => "pending"
UPDATE: body[data-state] "trying" => "error"
UPDATE: body[data-state] null => "error"
UPDATE: body[style] "" => "color: blue;"
UPDATE: body[style] "color: red;" => "color: blue;"
INSERT: main > p
INSERT: main > p::text("Caught: boom")
INSERT: main > span
INSERT: main > span::text("wait")
INSERT: .caught-banner
INSERT: .caught-banner::text("boom")
INSERT: em
INSERT: em::text("early")
```

# Update
```js
assert.equal(body.dataset.outer, "pending");
assert.ok(body.querySelector("em"));
```

# Update
```html
<main>
  <p>
    Caught: boom
  </p>
  <span>
    outer catch
  </span>
</main>
<div
  class="caught-banner"
>
  boom
</div>
```
## Change
```
UPDATE: body[data-outer] "pending" => null
REMOVE: em
REMOVE: main > span
INSERT: main > span
INSERT: main > span::text("outer catch")
```

# Update
```js
assert.equal(body.dataset.outer, undefined);
assert.equal(body.querySelector("em"), null);
assert.equal(body.dataset.state, "error");
```
