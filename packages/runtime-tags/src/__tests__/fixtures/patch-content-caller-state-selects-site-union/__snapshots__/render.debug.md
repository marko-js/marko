# Render `{"title":"a"}`
```html
<span />
<button
  class="toggle"
>
  toggle
</button>
```

# Update `{"title":"b","x":true}`
```html
<span />
<article>
  <em>
    send b
  </em>
</article>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
INSERT: article
```

# Update `{"title":"c","x":false}`
```html
<span />
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
REMOVE: article
```

# Update
```js
document.querySelector(".toggle").click();
```
```html
<span>
  bad
</span>
<section>
  <em>
    send c
  </em>
</section>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: span::text "" => "bad"
INSERT: section
INSERT: section > em
UPDATE: section > em::text@5 "" => "c"
```

# Update `{"title":"d","x":true}`
```html
<span>
  bad
</span>
<section>
  <em>
    send d
  </em>
</section>
<article>
  <em>
    send d
  </em>
</article>
<button
  class="toggle"
>
  toggle
</button>
```
## Change
```
UPDATE: section > em::text@5 "c" => "d"
INSERT: article
```
