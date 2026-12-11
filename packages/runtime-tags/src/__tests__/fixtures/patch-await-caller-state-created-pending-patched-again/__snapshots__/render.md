# Render `{"show":false,"promise":{}}`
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
```
## Change
```
UPDATE: .settle[disabled] "" => null
```

# Update `{"show":true,"promise":{}}`

# Update `{"show":true,"promise":{}}`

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
<p>
  static:settled
</p>
<output>
  1 static
</output>
```
## Change
```
INSERT: p, output
UPDATE: p::text@0 "" => "static"
UPDATE: p::text@7 "" => "settled"
INSERT: output::text("1 static")
```
