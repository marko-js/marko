# Render `{"tag":"b"}`
```html
<button>
  update
</button>
<b
  class="count-0"
>
  body
</b>
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  update
</button>
<b
  class="count-1"
>
  body
</b>
```
## Change
```
UPDATE: .count-1[class] "count-0" => "count-1"
```

# Update
```js
document.querySelector("button").click();
```
```html
<button>
  update
</button>
<b
  class="count-2"
>
  body
</b>
```
## Change
```
UPDATE: .count-2[class] "count-1" => "count-2"
```
