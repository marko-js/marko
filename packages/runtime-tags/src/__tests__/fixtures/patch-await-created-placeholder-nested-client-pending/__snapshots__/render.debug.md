# Render `{"show":false,"promise":{},"inner":{}}`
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

# Update `{"show":true,"promise":{},"inner":{}}`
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
  b
</p>
<output />
```
## Change
```
INSERT: p, output
```

# Update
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
<em>
  loading
</em>
```
## Change
```
REMOVE: output
REMOVE: p
INSERT: em
```

# Update stillLoading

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
  b
</p>
<output>
  mounted
</output>
<button
  class="inc"
>
  settled:1
</button>
```
## Change
```
REMOVE: em
INSERT: p, output, .inc
INSERT: output::text("mounted")
```

# Update mountedOnce
