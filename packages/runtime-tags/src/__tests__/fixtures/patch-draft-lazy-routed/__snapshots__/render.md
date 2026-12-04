# Render `{"status":"ready"}`
```html
<button>
  open
</button>
```

# Update
```js
document.querySelector("button").click();
```

# Update
```html
<button>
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
## Change
```
INSERT: a, p
```

# Update `{"status":"ready"}`
```html
<button>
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
```
## Change
```
UPDATE: p::text "ready" => "loading"
```

# Update assertReady
```html
<button>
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
## Change
```
UPDATE: p::text "loading" => "ready"
```
