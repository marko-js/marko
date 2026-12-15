# Render `{"q":"a"}`
```html
<p>
  a
</p>
<a
  class="plain"
  href="/x"
>
  plain
</a>
<a
  class="go"
  href="/y"
>
  go
</a>
<button>
  type
</button>
```

# Update
```js
document.querySelector("a.plain").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<p>
  a
</p>
<a
  class="plain"
  href="/x"
>
  plain
</a>
<a
  class="go"
  href="/y"
>
  go
</a>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "a" => "a"
UPDATE: p::text "clicked" => "a"
```

# Update
```js
document.querySelector("button").click();
```
```html
<p>
  typed
</p>
<a
  class="plain"
  href="/x"
>
  plain
</a>
<a
  class="go"
  href="/y"
>
  go
</a>
<button>
  type
</button>
```
## Change
```
UPDATE: p::text "a" => "typed"
```

# Update `{"q":"b"}`

# Update assertKept
