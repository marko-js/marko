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
  newa;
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
  newa;sameb;
</pre>
```
## Change
```
REMOVE: pre::text("newa;")
INSERT: pre::text("newa;sameb;")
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
  newa;sameb;
</pre>
```
## Change
```
INSERT: #out::text("v")
```

# Update assertShown

# Update `{"on":true,"title":"c"}`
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
  newa;sameb;samec;
</pre>
```
## Change
```
REMOVE: pre::text("newa;sameb;")
INSERT: pre::text("newa;sameb;samec;")
```

# Update assertShown
