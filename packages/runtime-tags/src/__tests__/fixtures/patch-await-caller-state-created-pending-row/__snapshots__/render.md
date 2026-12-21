# Render `{"show":false,"rows":[],"promise":{}}`
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
  disabled=""
>
  settle
</button>
<output />
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<output />
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"rows":[],"promise":{}}`

# Update `{"show":true,"rows":["a","b"],"promise":{}}`

# Update `{"show":true,"rows":["b"],"promise":{}}`

# Update
```js
document.querySelector("button.settle").click();
```
```html
<button
  class="open"
>
  pend
</button>
<button
  class="settle"
>
  settle
</button>
<output>
  b
</output>
<b>
  b
</b>
<p>
  settled
</p>
```
## Change
```
INSERT: output::text("b")
INSERT: b, p
UPDATE: p::text " " => "settled"
```

# Update
```js
assert.equal(document.querySelector("output").textContent, "b");
```
