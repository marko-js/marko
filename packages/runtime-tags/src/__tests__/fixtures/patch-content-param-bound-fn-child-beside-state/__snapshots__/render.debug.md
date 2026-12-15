# Render `{"title":"a"}`
```html
<button
  class="call"
>
  a:0
</button>
```

# Update `{"title":"b"}`
```html
<button
  class="call"
>
  b:0
</button>
```
## Change
```
UPDATE: .call::text "a:0" => "b:0"
```

# Update
```js
d.querySelector(".call").click();
```
```html
<button
  class="call"
>
  b:1
</button>
```
## Change
```
UPDATE: .call::text "b:0" => "b:1"
```

# Update `{"title":"c"}`
```html
<button
  class="call"
>
  c:1
</button>
```
## Change
```
UPDATE: .call::text "b:1" => "c:1"
```

# Update
```js
d.querySelector(".call").click();
```
```html
<button
  class="call"
>
  c:2
</button>
```
## Change
```
UPDATE: .call::text "c:1" => "c:2"
```
