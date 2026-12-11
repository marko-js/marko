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
   
</button>
<button
  class="m"
>
   
</button>
```
## Change
```
INSERT: button:nth-of-type(3), button:nth-of-type(4)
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
  undefined!
</button>
<button
  class="m"
>
   
</button>
```
## Change
```
UPDATE: button:nth-of-type(3)::text " " => "undefined!"
```
