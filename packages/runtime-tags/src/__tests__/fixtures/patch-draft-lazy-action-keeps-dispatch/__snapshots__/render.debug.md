# Render `{"status":"ready"}`
```html
<button
  class="open"
>
  open
</button>
<a
  href="/next"
>
  next
</a>
<p>
  ready
</p>
```

# Update
```js
document.querySelector("button.open").click();
```
```html
<button
  class="open"
>
  open
</button>
<a
  href="/next"
>
  next
</a>
<p>
  ready
</p>
<button
  class="go"
>
  idle
</button>
```
## Change
```
INSERT: .go
```

# Update `{"status":"ready"}`
```html
<button
  class="open"
>
  open
</button>
<a
  href="/next"
>
  next
</a>
<p>
  loading
</p>
<button
  class="go"
>
  idle
</button>
```
## Change
```
UPDATE: p::text "ready" => "loading"
```

# Update assertReady
```html
<button
  class="open"
>
  open
</button>
<a
  href="/next"
>
  next
</a>
<p>
  ready
</p>
<button
  class="go"
>
  idle
</button>
```
## Change
```
UPDATE: p::text "loading" => "ready"
```
