# Render `{"show":false,"items":[{"id":"a1","label":"a"},{"id":"a2","label":"a"},{"id":"a3","label":"a"}],"promise":{}}`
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

# Update `{"show":true,"items":[{"id":"a1","label":"a"},{"id":"a2","label":"a"},{"id":"a3","label":"a"}],"promise":{}}`

# Update `{"show":true,"items":[{"id":"b1","label":"b"},{"id":"b2","label":"b"},{"id":"b3","label":"b"}],"promise":{}}`

# Update `{"show":true,"items":[{"id":"c1","label":"c"},{"id":"c2","label":"c"},{"id":"c3","label":"c"}],"promise":{}}`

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
  ccc
</output>
<p>
  c:settled
</p>
<p>
  c:settled
</p>
<p>
  c:settled
</p>
```
## Change
```
INSERT: output
INSERT: output::text("c")
INSERT: output::text("cc")
REMOVE: output::text("c")
REMOVE: output::text("cc")
INSERT: output::text("ccc")
INSERT: p:nth-of-type(1)
UPDATE: p:nth-of-type(1)::text@2 "" => "settled"
INSERT: p:nth-of-type(2)
UPDATE: p:nth-of-type(2)::text@2 "" => "settled"
INSERT: p:nth-of-type(3)
UPDATE: p:nth-of-type(3)::text@2 "" => "settled"
```

# Update showsTheLastRows
