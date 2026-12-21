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
<p>
  hidden
</p>
```
## Change
```
REMOVE: button
INSERT: p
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
REMOVE: p
INSERT: .call
UPDATE: .call::text " " => "c"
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
