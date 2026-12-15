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
<p>
  a
</p>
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
  new;
</pre>
<p>
  b
</p>
```
## Change
```
UPDATE: p::text "a" => "b"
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
  v
</output>
<button
  class="call"
>
  call
</button>
<pre>
  new;
</pre>
<p>
  b
</p>
```
## Change
```
INSERT: #out::text("v")
```

# Update assertShown
