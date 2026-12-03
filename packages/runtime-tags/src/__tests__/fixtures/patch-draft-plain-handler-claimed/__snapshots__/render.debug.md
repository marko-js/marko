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
```
## Change
```
UPDATE: .next::text "2" => "5"
```

# Update
```js
document.querySelector("a.top").click();
await new Promise(document.defaultView.requestAnimationFrame);
```
```html
<a
  class="next"
  href="/next"
>
  100
</a>
<a
  class="top"
  href="#top"
>
  top
</a>
```
## Change
```
UPDATE: .next::text "5" => "100"
```

# Update `{"page":7}`
