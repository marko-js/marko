# Render `{"show":false,"promise":{},"inner":{},"slow":{}}`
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

# Update `{"show":true,"promise":{},"inner":{},"slow":{"value":"SECRET_slow"}}`

# Update abandon

# Update `{"show":true,"promise":{},"inner":{},"slow":{"value":"SECRET_slow"}}`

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
  settled
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "settled"
```
## Console
```
ERROR Error: The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.
```

# Update showsTheBody
