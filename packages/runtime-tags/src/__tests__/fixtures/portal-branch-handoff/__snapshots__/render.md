# Render `{"show":true}`
```html
<button>
  toggle
</button>
<output />
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<output>
  true
</output>
```
## Change
```
UPDATE: body[class] "" => "active"
UPDATE: body[class] "active" => "active"
UPDATE: output::text "" => "true"
```

# Update
```js
assert.equal(d.body.className, "active");
```

# Update
```js
d.querySelector("button").click();
```
```html
<button>
  toggle
</button>
<output />
```
## Change
```
UPDATE: body[class] "" => "active"
UPDATE: body[class] "active" => "active"
UPDATE: output::text "true" => ""
```

# Update
```js
assert.equal(d.body.className, "active");
```
