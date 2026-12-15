# Render `{"page":1}`
```html
<a
  class="stay"
  href="/next"
>
  stay
</a>
<a
  class="go"
  href="/next"
>
  go
</a>
<p>
  1
</p>
```

# Update
```js
document.querySelector("a.stay").click();
await new Promise(document.defaultView.requestAnimationFrame);
await new Promise(setImmediate);
```
```html
<a
  class="stay"
  href="/next"
>
  stay
</a>
<a
  class="go"
  href="/next"
>
  go
</a>
<p>
  1
</p>
```
## Change
```
UPDATE: p::text "1" => "1"
UPDATE: p::text "2" => "1"
```

# Update assertShown

# Update `{"page":5}`
```html
<a
  class="stay"
  href="/next"
>
  stay
</a>
<a
  class="go"
  href="/next"
>
  go
</a>
<p>
  2
</p>
```
## Change
```
UPDATE: p::text "1" => "2"
```

# Update assertShown
```html
<a
  class="stay"
  href="/next"
>
  stay
</a>
<a
  class="go"
  href="/next"
>
  go
</a>
<p>
  5
</p>
```
## Change
```
UPDATE: p::text "2" => "5"
```
