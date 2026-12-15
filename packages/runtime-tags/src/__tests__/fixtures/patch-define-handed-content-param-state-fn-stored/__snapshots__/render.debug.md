# Render `{"title":"a","label":"k"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  call
</button>
<pre
  data-label="k"
>
  new;
</pre>
```

# Update `{"title":"b","label":"k"}`
```html
<output
  id="out"
/>
<button
  class="call"
>
  call
</button>
<pre
  data-label="k"
>
  new;new;
</pre>
```
## Change
```
UPDATE: pre[data-label] "k" => "k"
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
<pre
  data-label="k"
>
  new;new;
</pre>
```
## Change
```
INSERT: #out::text("v:b1")
```

# Update assertShown

# Update `{"title":"c","label":"k"}`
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
<pre
  data-label="k"
>
  new;new;new;
</pre>
```
## Change
```
UPDATE: pre[data-label] "k" => "k"
REMOVE: pre::text("new;new;")
INSERT: pre::text("new;new;new;")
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
  v:c1
</output>
<button
  class="call"
>
  call
</button>
<pre
  data-label="k"
>
  new;new;new;
</pre>
```
## Change
```
REMOVE: #out::text("v:b1")
INSERT: #out::text("v:c1")
```

# Update assertShown
