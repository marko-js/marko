# Render `{"on":true,"title":"a"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  call
</button>
<pre>
  new;
</pre>
```

# Update `{"on":true,"title":"b"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  call
</button>
<pre>
  new;new;
</pre>
```
## Change
```
REMOVE: pre::text("new;")
INSERT: pre::text("new;new;")
```

# Update assertShown

# Update
```js
document.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:b1
</output>
<button
  class="call"
>
  call
</button>
<pre>
  new;new;
</pre>
```
## Change
```
INSERT: #out::text("v:b1")
```

# Update assertShown
