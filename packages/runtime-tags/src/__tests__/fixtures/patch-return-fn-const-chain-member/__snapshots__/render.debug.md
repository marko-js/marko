# Render `{"title":"a"}`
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
  new;a
</pre>
```

# Update `{"title":"b"}`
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
  new;anew;b
</pre>
```
## Change
```
REMOVE: pre::text("new;a")
INSERT: pre::text("new;anew;b")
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
<button
  class="call"
>
  call
</button>
<pre>
  new;anew;b
</pre>
```
## Change
```
INSERT: #out::text("v:b")
```

# Update `{"title":"c"}`
```html
<output
  id="out"
>
  v:b
</output>
<button
  class="call"
>
  call
</button>
<pre>
  new;anew;bnew;c
</pre>
```
## Change
```
REMOVE: pre::text("new;anew;b")
INSERT: pre::text("new;anew;bnew;c")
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
  call
</button>
<pre>
  new;anew;bnew;c
</pre>
```
## Change
```
REMOVE: #out::text("v:b")
INSERT: #out::text("v:c")
```
