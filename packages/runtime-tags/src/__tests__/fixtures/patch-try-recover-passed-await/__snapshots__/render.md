# Render `{"page":"a","promise":{}}`
```html
<section>
  <h2>
    a
  </h2>
  <em>
    ready
  </em>
</section>
```

# Update `{"page":"b","promise":{"value":{}}}`
```html
<section>
  <h2>
    b
  </h2>
  <p>
    first
  </p>
</section>
```
## Change
```
REMOVE: section > em
UPDATE: section > h2::text "a" => "b"
INSERT: section > p
```

# Update
```js
assert.equal(doc.querySelector("p, em")?.textContent, expected);
```

# Update `{"page":"c","promise":{"value":{}}}`
```html
<section>
  <h2>
    c
  </h2>
  <p>
    again
  </p>
</section>
```
## Change
```
REMOVE: section > p
UPDATE: section > h2::text "b" => "c"
INSERT: section > p
```

# Update
```js
assert.equal(doc.querySelector("p, em")?.textContent, expected);
```

# Update `{"page":"d","promise":{"value":"done"}}`
```html
<section>
  <h2>
    d
  </h2>
  <em>
    done
  </em>
</section>
```
## Change
```
REMOVE: section > p
UPDATE: section > h2::text "c" => "d"
INSERT: section > em
```

# Update
```js
assert.equal(doc.querySelector("p, em")?.textContent, expected);
```
