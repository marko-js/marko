# Render `{"title":"a","other":"x","show":true}`
```html
<output
  id="out"
/>
<p>
  x
</p>
<button
  class="call"
>
  call
</button>
<pre>
  new;
</pre>
```

# Update `{"title":"a","other":"y","show":true}`
```html
<output
  id="out"
/>
<p>
  y
</p>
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
REMOVE: p::text("x")
INSERT: p::text("y")
```

# Update
```js
d.querySelector(".call").click();
```
```html
<output
  id="out"
>
  v:a
</output>
<p>
  y
</p>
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
INSERT: #out::text("v:a")
```

# Update `{"title":"b","other":"y","show":true}`
```html
<output
  id="out"
>
  v:a
</output>
<p>
  y
</p>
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
  v:b
</output>
<p>
  y
</p>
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
REMOVE: #out::text("v:a")
INSERT: #out::text("v:b")
```
