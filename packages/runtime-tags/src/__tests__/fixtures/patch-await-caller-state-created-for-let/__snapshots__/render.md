# Render `{"show":false,"items":["a","b"],"promise":{}}`

# Update `{"show":true,"items":["a","b"],"promise":{}}`
```html
<button
  class="m"
>
  va
</button>
<button
  class="m"
>
  vb
</button>
```
## Change
```
INSERT: button:nth-of-type(1)
UPDATE: button:nth-of-type(1)::text " " => "va"
INSERT: button:nth-of-type(2)
UPDATE: button:nth-of-type(2)::text " " => "vb"
```

# Update
```js
document.querySelector("button.m").click();
```
```html
<button
  class="m"
>
  va!
</button>
<button
  class="m"
>
  vb
</button>
```
## Change
```
UPDATE: button:nth-of-type(1)::text "va" => "va!"
```
