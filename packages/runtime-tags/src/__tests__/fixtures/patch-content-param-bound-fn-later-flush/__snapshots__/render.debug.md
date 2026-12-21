# Render `{"title":"a","promise":{}}`
```html
<output
  id="out"
/>
<p>
  p
</p>
<button
  class="call"
>
  call
</button>
```

# Update `{"title":"b","promise":{"value":"q"}}`
```html
<output
  id="out"
/>
<p>
  q
</p>
<button
  class="call"
>
  call
</button>
```
## Change
```
INSERT: ::text("loading")
REMOVE: .call
REMOVE: ::text("loading")
REMOVE: p
INSERT: p, .call
```

# Update
```js
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:b
</output>
<p>
  q
</p>
<button
  class="call"
>
  call
</button>
```
## Change
```
INSERT: #out::text("v:b")
```
