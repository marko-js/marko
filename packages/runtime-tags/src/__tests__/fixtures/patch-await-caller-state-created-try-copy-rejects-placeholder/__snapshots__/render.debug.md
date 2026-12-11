# Render `{"show":false,"label":"a","promise":{},"inner":{}}`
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

# Update `{"show":true,"label":"b","promise":{},"inner":{"value":{}}}`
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
INSERT: em
```
## Console
```
ERROR Error: The server caught a rejection of a promise this page settles, whose `@catch` the page does not show: the page loads the URL as a document instead.
```

## Patch rejected (navigate)

# Update
```js
document.querySelector("button.settle").click();
await new Promise((resolve) => setTimeout(resolve, 5));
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
  b:settled
</p>
<b>
  i
</b>
```
## Change
```
REMOVE: em
INSERT: p, b
```
