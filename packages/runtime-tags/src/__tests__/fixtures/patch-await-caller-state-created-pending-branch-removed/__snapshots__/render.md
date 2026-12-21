# Render `{"show":false,"flag":false,"promise":{}}`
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

# Update `{"show":true,"flag":false,"promise":{}}`

# Update `{"show":true,"flag":true,"promise":{}}`

# Update `{"show":true,"flag":false,"promise":{}}`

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
<output />
<p>
  settled
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "settled"
```

# Update
```js
assert.equal(document.querySelector("output").textContent, "");
```
