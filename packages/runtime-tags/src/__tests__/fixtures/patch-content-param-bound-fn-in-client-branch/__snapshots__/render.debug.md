# Render `{"title":"a"}`
```html
<button
  class="call"
>
  toggle
</button>
```

# Update `{"title":"b"}`

# Update
```js
d.querySelector(".call").click();
```
```html
<button
  class="call"
>
  toggle
</button>
<p>
  b:x
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "b:x"
```

# Update `{"title":"c"}`
```html
<button
  class="call"
>
  toggle
</button>
<p>
  c:x
</p>
```
## Change
```
UPDATE: p::text "b:x" => "c:x"
```

# Update
```js
d.querySelector(".call").click();
```
```html
<button
  class="call"
>
  toggle
</button>
```
## Change
```
REMOVE: p
```

# Update
```js
d.querySelector(".call").click();
```
```html
<button
  class="call"
>
  toggle
</button>
<p>
  c:x
</p>
```
## Change
```
INSERT: p
UPDATE: p::text " " => "c:x"
```
