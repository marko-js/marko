# Render `{"page":1}`
```html
<a
  class="one"
  href="/1"
>
  1
</a>
<a
  class="plain"
  href="/3"
>
  3
</a>
<p>
  1|idle
</p>
```

# Update `{"page":2}`
```html
<a
  class="one"
  href="/1"
>
  1
</a>
<a
  class="plain"
  href="/3"
>
  3
</a>
<p>
  2|saving
</p>
```
## Change
```
UPDATE: p::text@0 "1" => "2"
UPDATE: p::text@2 "idle" => "saving"
```

# Update
```html
<a
  class="one"
  href="/1"
>
  1
</a>
<a
  class="plain"
  href="/3"
>
  3
</a>
<p>
  2|idle
</p>
```
## Change
```
UPDATE: p::text@2 "saving" => "idle"
```

# Update assertIdle

# Update `{"page":3}`
```html
<a
  class="one"
  href="/1"
>
  1
</a>
<a
  class="plain"
  href="/3"
>
  3
</a>
<p>
  3|idle
</p>
```
## Change
```
UPDATE: p::text@0 "2" => "3"
```

# Update assertIdle

# Update `{"page":7,"slow":{"value":"done"}}`
```html
<a
  class="one"
  href="/1"
>
  1
</a>
<a
  class="plain"
  href="/3"
>
  3
</a>
<p>
  4|saving
</p>
wait
```
## Change
```
UPDATE: p::text@0 "3" => "4"
UPDATE: p::text@2 "idle" => "saving"
INSERT: ::text("wait")
```

# Update
```js
assert.equal(document.querySelector("p").textContent, "4|saving");
```

# Update `{"page":7,"slow":{"value":"done"}}`
```html
<a
  class="one"
  href="/1"
>
  1
</a>
<a
  class="plain"
  href="/3"
>
  3
</a>
<p>
  4|saving
</p>
<b>
  done
</b>
```
## Change
```
REMOVE: ::text("wait")
INSERT: b
```

# Update assertIdle
```html
<a
  class="one"
  href="/1"
>
  1
</a>
<a
  class="plain"
  href="/3"
>
  3
</a>
<p>
  7|idle
</p>
<b>
  done
</b>
```
## Change
```
UPDATE: p::text@0 "4" => "7"
UPDATE: p::text@2 "saving" => "idle"
```
