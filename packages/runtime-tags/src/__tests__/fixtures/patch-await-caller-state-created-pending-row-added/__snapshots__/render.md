# Render `{"show":false,"items":["a"],"promise":{}}`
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

# Update `{"show":true,"items":["a"],"promise":{}}`

# Update `{"show":true,"items":["a","b"],"promise":{}}`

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
<button
  class="m"
>
  settleda
</button>
<button
  class="m"
>
  settledb
</button>
```
## Change
```
INSERT: button:nth-of-type(3)
UPDATE: button:nth-of-type(3)::text " " => "settleda"
INSERT: button:nth-of-type(4)
UPDATE: button:nth-of-type(4)::text " " => "settledb"
```

# Update
```js
document.querySelector("button.m").click();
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
<button
  class="m"
>
  settleda!
</button>
<button
  class="m"
>
  settledb
</button>
```
## Change
```
UPDATE: button:nth-of-type(3)::text "settleda" => "settleda!"
```
