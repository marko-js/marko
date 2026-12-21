# Render `{"label":"a","childLabel":"x"}`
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

# Update `{"label":"b","childLabel":"x"}`

# Update
```js
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:x0
</output>
<button
  class="call"
>
  call
</button>
<pre>
  new;
</pre>
```
## Change
```
INSERT: #out::text("v:x0")
```

# Update `{"label":"b","childLabel":"y"}`
```html
<output
  id="out"
>
  v:x0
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
REMOVE: pre::text("new;")
INSERT: pre::text("new;new;")
```

# Update
```js
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:y0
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
REMOVE: #out::text("v:x0")
INSERT: #out::text("v:y0")
```
