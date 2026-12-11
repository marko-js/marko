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

# Update `{"show":true,"promise":{},"inner":{"value":{}}}`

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
  settled
</p>
<i>
  caught
</i>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "settled"
INSERT: i
```

## Patch rejected (navigate)
