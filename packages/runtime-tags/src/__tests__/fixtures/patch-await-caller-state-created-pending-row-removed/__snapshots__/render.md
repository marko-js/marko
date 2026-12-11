# Render `{"show":false,"items":["a","b"],"promise":{}}`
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

# Update `{"show":true,"items":["a","b"],"promise":{}}`

# Update `{"show":true,"items":["a"],"promise":{}}`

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
  a
</output>
<i>
  a
</i>
<p>
  settled
</p>
```
## Change
```
INSERT: output, p
INSERT: output::text("a")
INSERT: i
UPDATE: p::text " " => "settled"
```

# Update mountsTheRowLeft
