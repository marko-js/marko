# Render `{"title":"a"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  a
</button>
```

# Update `{"title":"b"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  b
</button>
```
## Change
```
UPDATE: .call::text "a" => "b"
```

# Update `{"title":"c"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  c
</button>
```
## Change
```
UPDATE: .call::text "b" => "c"
```

# Update
```js
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:c
</output>
<button
  class="call"
>
  c
</button>
```
## Change
```
INSERT: #out::text("v:c")
```
