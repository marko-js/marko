# Render `{"page":1}`
```html
<a
  class="next"
  href="/next"
>
  1
</a>
<a
  class="top"
  href="#top"
>
  top
</a>
<button>
  fifty
</button>
```

# Update `{"page":5}`
```html
<a
  class="next"
  href="/next"
>
  2
</a>
<a
  class="top"
  href="#top"
>
  top
</a>
<button>
  fifty
</button>
```
## Change
```
UPDATE: .next::text "1" => "2"
```

# Update
```html
<a
  class="next"
  href="/next"
>
  5
</a>
<a
  class="top"
  href="#top"
>
  top
</a>
<button>
  fifty
</button>
```
## Change
```
UPDATE: .next::text "2" => "5"
```

# Update
```js
document.querySelector("a.top").click();
await Promise.resolve();
assert.equal(document.querySelector("a.next").textContent, "5");
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<a
  class="next"
  href="/next"
>
  5
</a>
<a
  class="top"
  href="#top"
>
  top
</a>
<button>
  fifty
</button>
```
## Change
```
UPDATE: .next::text "100" => "5"
UPDATE: .next::text "5" => "5"
```

# Update `{"page":7}`
```html
<a
  class="next"
  href="/next"
>
  7
</a>
<a
  class="top"
  href="#top"
>
  top
</a>
<button>
  fifty
</button>
```
## Change
```
UPDATE: .next::text "5" => "7"
```

# Update `{"page":8}`
```html
<a
  class="next"
  href="/next"
>
  50
</a>
<a
  class="top"
  href="#top"
>
  top
</a>
<button>
  fifty
</button>
```
## Change
```
UPDATE: .next::text "7" => "50"
```

# Update assertKept
