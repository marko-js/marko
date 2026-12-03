# Render `{"label":"a","promise":{}}`
```html
<button
  class="swap"
>
  swap
</button>
```

# Update
```html
<button
  class="swap"
>
  swap
</button>
<p>
  a
</p>
```
## Change
```
INSERT: #document > html > head > title
INSERT: #document > html > head > title::text("a")
INSERT: p
UPDATE: p::text " " => "a"
```

# Update `{"label":"b","promise":{}}`

# Update assertTitle
